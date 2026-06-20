import { useRef, useCallback, useEffect } from 'react'
import * as Tone from 'tone'
import { chordToNotes } from '../utils/chordUtils'
import { useSequencerStore } from '../store/sequencerStore'
import type { ChordEvent } from '../types'

const SALAMANDER_BASE = 'https://tonejs.github.io/audio/salamander/'

const SALAMANDER_URLS: Record<string, string> = {
  A0: 'A0.mp3', C1: 'C1.mp3', 'D#1': 'Ds1.mp3', 'F#1': 'Fs1.mp3',
  A1: 'A1.mp3', C2: 'C2.mp3', 'D#2': 'Ds2.mp3', 'F#2': 'Fs2.mp3',
  A2: 'A2.mp3', C3: 'C3.mp3', 'D#3': 'Ds3.mp3', 'F#3': 'Fs3.mp3',
  A3: 'A3.mp3', C4: 'C4.mp3', 'D#4': 'Ds4.mp3', 'F#4': 'Fs4.mp3',
  A4: 'A4.mp3', C5: 'C5.mp3', 'D#5': 'Ds5.mp3', 'F#5': 'Fs5.mp3',
  A5: 'A5.mp3', C6: 'C6.mp3', 'D#6': 'Ds6.mp3', 'F#6': 'Fs6.mp3',
  A6: 'A6.mp3', C7: 'C7.mp3', 'D#7': 'Ds7.mp3', 'F#7': 'Fs7.mp3',
  A7: 'A7.mp3', C8: 'C8.mp3',
}

interface ScheduledChord {
  chord: ChordEvent
  startSecs: number
  durationSecs: number
}

export function useAudioEngine() {
  // Piano: PolySynth (immediate) → upgraded to Salamander Sampler when loaded
  const synthRef     = useRef<Tone.PolySynth | null>(null)
  const samplerRef   = useRef<Tone.Sampler | null>(null)
  // Master gain — kill switch: set to 0 on stop to silence pre-scheduled audio
  const masterGainRef = useRef<Tone.Gain | null>(null)

  const playbackStartTimeRef = useRef(0)
  const stopTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)
  const loopTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null)

  const setPlaybackState   = useSequencerStore(s => s.setPlaybackState)
  const setCurrentPosition = useSequencerStore(s => s.setCurrentPosition)
  const setInstrumentStatus = useSequencerStore(s => s.setInstrumentStatus)
  const playbackState      = useSequencerStore(s => s.playbackState)

  // ── Init ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    // Master gain — all audio routes through here so stop() can kill it instantly
    const masterGain = new Tone.Gain(1).toDestination()
    masterGainRef.current = masterGain

    // Piano (PolySynth) — ready immediately, piano-like envelope
    const synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'triangle' as const },
      envelope: { attack: 0.005, decay: 1.2, sustain: 0.05, release: 2.5 },
      volume: -6,
    })
    synth.connect(masterGain)
    synthRef.current = synth

    setInstrumentStatus('ready')

    // Salamander Grand Piano — loads in background, upgrades piano silently
    const sampler = new Tone.Sampler({
      urls: SALAMANDER_URLS,
      release: 1.5,
      baseUrl: SALAMANDER_BASE,
      onload: () => {
        sampler.connect(masterGain)
        samplerRef.current = sampler
      },
    })

    return () => {
      synth.dispose()
      sampler.dispose()
      masterGain.dispose()
      synthRef.current   = null
      samplerRef.current = null
      masterGainRef.current = null
    }
  }, [setInstrumentStatus])

  // ── Playhead polling ──────────────────────────────────────────────────────
  useEffect(() => {
    if (playbackState !== 'playing') return
    const interval = setInterval(() => {
      const { bpm, timeSignature, chordsTimeline } = useSequencerStore.getState()
      if (!chordsTimeline.length) return
      const beatsPerMeasure = timeSignature[0]
      const secsPerBeat = 60 / bpm
      const elapsed = Tone.now() - playbackStartTimeRef.current
      if (elapsed < 0) return
      const elapsedBeats = elapsed / secsPerBeat
      const measure = Math.floor(elapsedBeats / beatsPerMeasure) + 1
      const beat    = Math.floor(elapsedBeats % beatsPerMeasure) + 1
      setCurrentPosition({ measure, beat })
    }, 50)
    return () => clearInterval(interval)
  }, [playbackState, setCurrentPosition])

  // ── Helpers ───────────────────────────────────────────────────────────────
  function getPiano(): Tone.PolySynth | Tone.Sampler {
    return samplerRef.current ?? (synthRef.current as Tone.PolySynth)
  }

  function buildSchedule(): { events: ScheduledChord[]; totalSecs: number } {
    const { chordsTimeline, bpm, timeSignature } = useSequencerStore.getState()
    const beatsPerMeasure = timeSignature[0]
    const secsPerBeat = 60 / bpm

    const sorted = [...chordsTimeline].sort((a, b) => {
      const ta = (a.measure - 1) * beatsPerMeasure + (a.beat - 1)
      const tb = (b.measure - 1) * beatsPerMeasure + (b.beat - 1)
      return ta - tb
    })

    const events: ScheduledChord[] = sorted.map((chord, i) => {
      const next = sorted[i + 1]
      const absStart = (chord.measure - 1) * beatsPerMeasure + (chord.beat - 1)
      const absEnd = next
        ? (next.measure - 1) * beatsPerMeasure + (next.beat - 1)
        : absStart + beatsPerMeasure
      return {
        chord,
        startSecs: absStart * secsPerBeat,
        durationSecs: Math.max(0.2, (absEnd - absStart) * secsPerBeat - 0.05),
      }
    })

    const last    = sorted[sorted.length - 1]
    const lastAbs = (last.measure - 1) * beatsPerMeasure + (last.beat - 1)
    const totalSecs = (lastAbs + beatsPerMeasure) * secsPerBeat

    return { events, totalSecs }
  }

  function scheduleChords(events: ScheduledChord[], startAt: number) {
    const piano = getPiano()
    for (const { chord, startSecs, durationSecs } of events) {
      const notes = chordToNotes(chord.root, chord.quality)
      piano.triggerAttackRelease(notes, durationSecs, startAt + startSecs)
    }
  }

  // ── Controls ──────────────────────────────────────────────────────────────
  const stop = useCallback(() => {
    if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
    if (loopTimerRef.current) clearTimeout(loopTimerRef.current)

    // Kill all audio immediately (pre-scheduled notes included)
    const mg = masterGainRef.current
    if (mg) {
      mg.gain.cancelScheduledValues(Tone.now())
      mg.gain.rampTo(0, 0.02)  // 20ms ramp avoids click
    }
    // Release voices and restore gain for next playback
    synthRef.current?.releaseAll()
    samplerRef.current?.releaseAll()
    setTimeout(() => { mg?.gain.rampTo(1, 0.01) }, 150)

    setPlaybackState('stopped')
    setCurrentPosition(null)
  }, [setPlaybackState, setCurrentPosition])

  const play = useCallback(async () => {
    const { instrumentStatus, chordsTimeline } = useSequencerStore.getState()
    if (instrumentStatus !== 'ready') return
    if (chordsTimeline.length === 0) return

    await Tone.start()

    if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
    if (loopTimerRef.current) clearTimeout(loopTimerRef.current)

    const { events, totalSecs } = buildSchedule()
    const startAt = Tone.now() + 0.05

    playbackStartTimeRef.current = startAt
    scheduleChords(events, startAt)
    setPlaybackState('playing')

    function scheduleEnd() {
      const { loop, bpm, timeSignature } = useSequencerStore.getState()
      if (loop) {
        // Wait for the full timeline + 1 extra measure of silence before repeating
        const secsPerMeasure = timeSignature[0] * (60 / bpm)
        loopTimerRef.current = setTimeout(() => {
          const loopAt = Tone.now() + 0.02
          playbackStartTimeRef.current = loopAt
          scheduleChords(events, loopAt)
          scheduleEnd()
        }, (totalSecs + secsPerMeasure) * 1000)
      } else {
        stopTimerRef.current = setTimeout(() => {
          setPlaybackState('stopped')
          setCurrentPosition(null)
        }, totalSecs * 1000 + 200)
      }
    }

    scheduleEnd()
  }, [stop, setPlaybackState, setCurrentPosition])

  const pause  = useCallback(() => stop(), [stop])
  const resume = useCallback(() => play(), [play])

  return { play, pause, resume, stop }
}
