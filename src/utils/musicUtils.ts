import type { Interval } from '../types'

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// Standard tuning MIDI values: E2 A2 D3 G3 B3 E4
const OPEN_STRING_MIDI = [40, 45, 50, 55, 59, 64]

export const SEMITONE_TO_INTERVAL: Record<number, Interval> = {
  0: 'R',
  1: 'b2', 2: '2',
  3: 'b3', 4: '3',
  5: '4',  6: '#4',
  7: '5',
  8: 'b6', 9: '6',
  10: 'b7', 11: '7',
}

export function getMidiNote(stringIndex: number, fretIndex: number): number {
  return OPEN_STRING_MIDI[stringIndex] + fretIndex
}

export function getIntervalFromSemitones(semitones: number): Interval {
  const normalized = ((semitones % 12) + 12) % 12
  return SEMITONE_TO_INTERVAL[normalized]
}

function parseTuningNote(tuningNote: string): number {
  const letter = tuningNote.slice(0, -1)
  const octave = parseInt(tuningNote.slice(-1))
  const noteIndex = NOTE_NAMES.indexOf(letter.toUpperCase())
  return noteIndex + (octave + 1) * 12
}

export function getNoteNameAtFret(tuningNote: string, fretIndex: number): string {
  const base = parseTuningNote(tuningNote)
  return NOTE_NAMES[(base + fretIndex) % 12]
}

export function getNoteNameWithOctave(tuningNote: string, fretIndex: number): string {
  const base = parseTuningNote(tuningNote)
  const midiIndex = base + fretIndex
  const note = NOTE_NAMES[midiIndex % 12]
  const octave = Math.floor(midiIndex / 12) - 1
  return `${note}${octave}`
}
