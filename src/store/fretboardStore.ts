import { create } from 'zustand'
import type { Note, Connection, Interval, FretboardConfig, LabelMode } from '../types'
import { DEFAULT_CONFIG, SCALE_INTERVAL_COLORS, DEFAULT_INTERVAL_COLORS } from '../types'
import { getMidiNote, getIntervalFromSemitones, SEMITONE_TO_INTERVAL } from '../utils/musicUtils'
import { CHROMATIC_NOTES } from '../data/scales'
import type { ChordVoicing } from '../data/chordVoicings'

interface FretboardState {
  notes: Note[]
  connections: Connection[]
  config: FretboardConfig
  activeInterval: Interval
  activeColor: string
  activeFinger: number
  connectionMode: boolean
  labelMode: LabelMode

  addNote: (stringIndex: number, fretIndex: number) => void
  removeNote: (id: string) => void
  toggleNote: (stringIndex: number, fretIndex: number) => void
  updateNoteInterval: (id: string, interval: Interval) => void
  updateNoteColor: (id: string, color: string) => void
  updateNoteFinger: (id: string, finger: number) => void
  clearFretboard: () => void

  setActiveInterval: (interval: Interval) => void
  setActiveColor: (color: string) => void
  setActiveFinger: (finger: number) => void
  setConnectionMode: (enabled: boolean) => void
  setLabelMode: (mode: LabelMode) => void

  toggleConnection: (fromNoteId: string, toNoteId: string) => void
  clearConnections: () => void

  applyScale: (rootNote: string, semitones: number[]) => void
  applyTriadConnections: (voicings: string[][]) => void
  applyChordVoicing: (voicing: ChordVoicing) => void
}

function makeNoteId(stringIndex: number, fretIndex: number): string {
  return `s${stringIndex}-f${fretIndex}`
}

function makeConnectionId(fromNoteId: string, toNoteId: string): string {
  return `${fromNoteId}__${toNoteId}`
}

export const useFretboardStore = create<FretboardState>((set, get) => ({
  notes: [],
  connections: [],
  config: DEFAULT_CONFIG,
  activeInterval: 'R',
  activeColor: '#ef4444',
  activeFinger: 1,
  connectionMode: false,
  labelMode: 'interval',

  addNote: (stringIndex, fretIndex) => {
    const { activeInterval, activeColor, activeFinger, labelMode, notes } = get()

    // Auto-detect interval when a tonic exists on the board
    const tonic = notes.find(n => n.interval === 'R')
    let interval: Interval = activeInterval

    if (tonic) {
      const tonicMidi = getMidiNote(tonic.stringIndex, tonic.fretIndex)
      const newMidi = getMidiNote(stringIndex, fretIndex)
      interval = getIntervalFromSemitones(newMidi - tonicMidi)
    }

    // En modo "dedo" la nota nace con digitación: cuerda al aire = 0,
    // el resto toma el dedo activo del panel
    const finger = labelMode === 'finger'
      ? (fretIndex === 0 ? 0 : activeFinger)
      : undefined

    const note: Note = {
      id: makeNoteId(stringIndex, fretIndex),
      stringIndex,
      fretIndex,
      interval,
      color: activeColor,
      finger,
    }
    set(state => ({ notes: [...state.notes, note] }))
  },

  removeNote: (id) => {
    set(state => ({
      notes: state.notes.filter(n => n.id !== id),
      connections: state.connections.filter(
        c => c.fromNoteId !== id && c.toNoteId !== id
      ),
    }))
  },

  toggleNote: (stringIndex, fretIndex) => {
    const { notes, addNote, removeNote } = get()
    const id = makeNoteId(stringIndex, fretIndex)
    const existing = notes.find(n => n.id === id)
    if (existing) {
      removeNote(existing.id)
    } else {
      addNote(stringIndex, fretIndex)
    }
  },

  updateNoteInterval: (id, interval) => {
    set(state => ({
      notes: state.notes.map(n => n.id === id ? { ...n, interval } : n),
    }))
  },

  updateNoteColor: (id, color) => {
    set(state => ({
      notes: state.notes.map(n => n.id === id ? { ...n, color } : n),
    }))
  },

  updateNoteFinger: (id, finger) => {
    set(state => ({
      notes: state.notes.map(n => n.id === id ? { ...n, finger } : n),
    }))
  },

  clearFretboard: () => set({ notes: [], connections: [] }),

  setActiveInterval: (interval) => {
    set({ activeInterval: interval })
  },

  setActiveColor: (color) => set({ activeColor: color }),

  setActiveFinger: (finger) => set({ activeFinger: finger }),

  setConnectionMode: (enabled) => set({ connectionMode: enabled }),

  setLabelMode: (mode) => set({ labelMode: mode }),

  toggleConnection: (fromNoteId, toNoteId) => {
    if (fromNoteId === toNoteId) return
    const id = makeConnectionId(fromNoteId, toNoteId)
    const reverseId = makeConnectionId(toNoteId, fromNoteId)
    const { connections } = get()
    const exists = connections.find(c => c.id === id || c.id === reverseId)
    if (exists) {
      set(state => ({ connections: state.connections.filter(c => c.id !== exists.id) }))
    } else {
      const conn: Connection = { id, fromNoteId, toNoteId }
      set(state => ({ connections: [...state.connections, conn] }))
    }
  },

  clearConnections: () => set({ connections: [] }),

  applyScale: (rootNote, semitones) => {
    const { config } = get()
    const { stringCount, fretCount } = config
    const rootSemitone = CHROMATIC_NOTES.indexOf(rootNote)
    const semitoneSet = new Set(semitones)

    const notes: Note[] = []
    for (let s = 0; s < stringCount; s++) {
      for (let f = 0; f <= fretCount; f++) {
        const midi = getMidiNote(s, f)
        const diff = ((midi % 12) - rootSemitone + 12) % 12
        if (semitoneSet.has(diff)) {
          const interval = SEMITONE_TO_INTERVAL[diff]
          notes.push({
            id: `s${s}-f${f}`,
            stringIndex: s,
            fretIndex: f,
            interval,
            color: SCALE_INTERVAL_COLORS[interval],
          })
        }
      }
    }

    set({ notes, connections: [] })
  },

  applyChordVoicing: (voicing) => {
    const notes: Note[] = voicing.positions.map(pos => ({
      id: `s${pos.stringIndex}-f${pos.fretIndex}`,
      stringIndex: pos.stringIndex,
      fretIndex: pos.fretIndex,
      interval: pos.interval,
      color: DEFAULT_INTERVAL_COLORS[pos.interval],
      finger: pos.finger,
    }))
    set({ notes, connections: [] })
  },

  applyTriadConnections: (voicings) => {
    const { notes } = get()
    const connections: Connection[] = []

    for (const ids of voicings) {
      // Ordenar las 3 notas del voicing de menor a mayor pitch
      const voicingNotes = ids
        .map(id => notes.find(n => n.id === id))
        .filter((n): n is Note => n !== undefined)
        .sort((a, b) => getMidiNote(a.stringIndex, a.fretIndex) - getMidiNote(b.stringIndex, b.fretIndex))

      for (let i = 0; i < voicingNotes.length - 1; i++) {
        const from = voicingNotes[i]
        const to = voicingNotes[i + 1]
        connections.push({ id: `${from.id}__${to.id}`, fromNoteId: from.id, toNoteId: to.id })
      }
    }

    set({ connections })
  },
}))
