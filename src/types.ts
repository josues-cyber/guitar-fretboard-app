export type Interval =
  | 'R'
  | 'b2' | '2'
  | 'b3' | '3'
  | '4'  | '#4'
  | '5'
  | 'b6' | '6'
  | 'b7' | '7'

export interface Note {
  id: string
  stringIndex: number  // 0 = 6th string (low E), 5 = 1st string (high e)
  fretIndex: number    // 0 = open, 1-24
  interval: Interval
  color: string
  finger?: number      // 0 = open string, 1-4 = index/middle/ring/pinky
}

export type LabelMode = 'interval' | 'finger'

export interface Connection {
  id: string
  fromNoteId: string
  toNoteId: string
}

export interface FretboardConfig {
  stringCount: number
  fretCount: number
  tuning: string[]    // e.g. ['E2','A2','D3','G3','B3','E4']
}

export interface NotePosition {
  noteId: string
  x: number
  y: number
}

export const DEFAULT_CONFIG: FretboardConfig = {
  stringCount: 6,
  fretCount: 22,
  tuning: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'],
}

export const INLAY_FRETS = new Set([3, 5, 7, 9, 12, 15, 17, 19, 21, 24])
export const DOUBLE_INLAY_FRETS = new Set([12, 24])

export const INTERVAL_LABELS: Record<Interval, string> = {
  R: 'R', b2: 'b2', '2': '2', b3: 'b3', '3': '3',
  '4': '4', '#4': '#4', '5': '5', b6: 'b6', '6': '6',
  b7: 'b7', '7': '7',
}

export const DEFAULT_INTERVAL_COLORS: Record<Interval, string> = {
  R: '#ef4444',
  b2: '#f97316', '2': '#f59e0b',
  b3: '#84cc16', '3': '#22c55e',
  '4': '#06b6d4', '#4': '#0ea5e9',
  '5': '#3b82f6',
  b6: '#8b5cf6', '6': '#a855f7',
  b7: '#ec4899', '7': '#f43f5e',
}

export const COLOR_PALETTE = [
  '#ef4444', '#f97316', '#f59e0b', '#84cc16',
  '#22c55e', '#06b6d4', '#3b82f6', '#8b5cf6',
  '#ec4899', '#ffffff', '#94a3b8', '#64748b',
]

export const ALL_INTERVALS: Interval[] = [
  'R', 'b2', '2', 'b3', '3', '4', '#4', '5', 'b6', '6', 'b7', '7',
]

// ─── Sequencer / Backing Track ───────────────────────────────────────────────

export type ChordQuality =
  | 'M' | 'm' | '°' | '+' | 'sus2' | 'sus4'
  | 'maj7' | 'm7' | '7' | 'm7b5'
  | 'add9' | '7sus4' | 'dim7' | 'aug7'

export interface ChordEvent {
  id: string
  measure: number
  beat: number
  root: string
  quality: ChordQuality
}

export type PlaybackState = 'stopped' | 'playing' | 'paused'

export interface PlaybackPosition {
  measure: number
  beat: number
}

// ─────────────────────────────────────────────────────────────────────────────

// Naturales = rojo, cada alteración tiene su propio color distintivo
export const SCALE_INTERVAL_COLORS: Record<Interval, string> = {
  R:   '#ef4444', // rojo
  '2': '#ef4444',
  '3': '#ef4444',
  '4': '#ef4444',
  '5': '#ef4444',
  '6': '#ef4444',
  '7': '#ef4444',
  b2:  '#f97316', // naranja
  b3:  '#db2777', // rosado
  '#4':'#22c55e', // verde
  b6:  '#3b82f6', // azul
  b7:  '#a855f7', // violeta
}
