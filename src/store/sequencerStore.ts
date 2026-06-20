import { create } from 'zustand'
import type { ChordEvent, ChordQuality, PlaybackState, PlaybackPosition } from '../types'

export type InstrumentStatus = 'loading' | 'ready' | 'error'

interface SequencerState {
  bpm: number
  timeSignature: [number, number]
  key: string
  chordsTimeline: ChordEvent[]
  playbackState: PlaybackState
  currentPosition: PlaybackPosition | null
  totalMeasures: number
  loop: boolean
  instrumentStatus: InstrumentStatus

  setBpm: (bpm: number) => void
  setTimeSignature: (ts: [number, number]) => void
  setKey: (key: string) => void
  setChordAt: (measure: number, beat: number, root: string, quality: ChordQuality) => void
  removeChordAt: (measure: number, beat: number) => void
  setPlaybackState: (state: PlaybackState) => void
  setCurrentPosition: (pos: PlaybackPosition | null) => void
  setTotalMeasures: (count: number) => void
  setLoop: (loop: boolean) => void
  setInstrumentStatus: (status: InstrumentStatus) => void
  clearTimeline: () => void
}

export const useSequencerStore = create<SequencerState>((set) => ({
  bpm: 120,
  timeSignature: [4, 4],
  key: 'C',
  chordsTimeline: [],
  playbackState: 'stopped',
  currentPosition: null,
  totalMeasures: 4,
  loop: false,
  instrumentStatus: 'loading',

  setBpm: (bpm) => set({ bpm: Math.max(40, Math.min(240, Math.round(bpm))) }),
  setTimeSignature: (ts) => set({ timeSignature: ts }),
  setKey: (key) => set({ key }),

  setChordAt: (measure, beat, root, quality) => {
    const id = `m${measure}-b${beat}`
    set(state => {
      const filtered = state.chordsTimeline.filter(c => c.id !== id)
      return { chordsTimeline: [...filtered, { id, measure, beat, root, quality }] }
    })
  },

  removeChordAt: (measure, beat) => {
    const id = `m${measure}-b${beat}`
    set(state => ({ chordsTimeline: state.chordsTimeline.filter(c => c.id !== id) }))
  },

  setPlaybackState: (playbackState) => set({ playbackState }),
  setCurrentPosition: (currentPosition) => set({ currentPosition }),
  setLoop: (loop) => set({ loop }),
  setInstrumentStatus: (instrumentStatus) => set({ instrumentStatus }),
  setTotalMeasures: (n) => set(state => ({
    totalMeasures: Math.max(1, n),
    chordsTimeline: state.chordsTimeline.filter(c => c.measure <= Math.max(1, n)),
  })),
  clearTimeline: () => set({ chordsTimeline: [] }),
}))
