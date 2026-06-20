import { CHROMATIC_NOTES } from '../data/scales'
import type { ChordQuality } from '../types'

export const CHORD_QUALITIES: { quality: ChordQuality; label: string; symbol: string }[] = [
  { quality: 'M',     label: 'Mayor',     symbol: '' },
  { quality: 'm',     label: 'Menor',     symbol: 'm' },
  { quality: '°',     label: 'Dism.',     symbol: '°' },
  { quality: '+',     label: 'Aum.',      symbol: '+' },
  { quality: 'sus2',  label: 'Sus2',      symbol: 'sus2' },
  { quality: 'sus4',  label: 'Sus4',      symbol: 'sus4' },
  { quality: 'maj7',  label: 'Δ7',        symbol: 'Δ7' },
  { quality: 'm7',    label: 'm7',        symbol: 'm7' },
  { quality: '7',     label: 'Dom7',      symbol: '7' },
  { quality: 'm7b5',  label: 'ø7',        symbol: 'ø7' },
  { quality: 'add9',  label: 'add9',      symbol: 'add9' },
  { quality: '7sus4', label: '7sus4',     symbol: '7sus4' },
  { quality: 'dim7',  label: 'dim7',      symbol: '°7' },
  { quality: 'aug7',  label: 'aug7',      symbol: '+7' },
]

const CHORD_INTERVALS: Record<ChordQuality, number[]> = {
  'M':     [0, 4, 7],
  'm':     [0, 3, 7],
  '°':     [0, 3, 6],
  '+':     [0, 4, 8],
  'sus2':  [0, 2, 7],
  'sus4':  [0, 5, 7],
  'maj7':  [0, 4, 7, 11],
  'm7':    [0, 3, 7, 10],
  '7':     [0, 4, 7, 10],
  'm7b5':  [0, 3, 6, 10],
  'add9':  [0, 2, 4, 7],
  '7sus4': [0, 5, 7, 10],
  'dim7':  [0, 3, 6, 9],
  'aug7':  [0, 4, 8, 10],
}

export function chordToNotes(root: string, quality: ChordQuality, baseOctave = 4): string[] {
  const rootIdx = CHROMATIC_NOTES.indexOf(root)
  if (rootIdx === -1) return []
  const intervals = CHORD_INTERVALS[quality]
  let octave = baseOctave
  let prev = -1
  return intervals.map(interval => {
    const semitone = (rootIdx + interval) % 12
    if (semitone <= prev) octave++
    prev = semitone
    return `${CHROMATIC_NOTES[semitone]}${octave}`
  })
}

export function chordLabel(root: string, quality: ChordQuality): string {
  const q = CHORD_QUALITIES.find(cq => cq.quality === quality)
  return `${root}${q?.symbol ?? quality}`
}
