import { CHROMATIC_NOTES } from '../data/scales'
import { getMidiNote } from './musicUtils'
import type { Note } from '../types'

export interface TriadType {
  name: string
  symbol: string
  intervals: number[]  // semitonos desde la raíz
}

export const TRIAD_TYPES: TriadType[] = [
  { name: 'Mayor',      symbol: 'M',    intervals: [0, 4, 7] },
  { name: 'Menor',      symbol: 'm',    intervals: [0, 3, 7] },
  { name: 'Disminuida', symbol: '°',    intervals: [0, 3, 6] },
  { name: 'Aumentada',  symbol: '+',    intervals: [0, 4, 8] },
  { name: 'Sus2',       symbol: 'sus2', intervals: [0, 2, 7] },
  { name: 'Sus4',       symbol: 'sus4', intervals: [0, 5, 7] },
]

// Grupos de 3 cuerdas adyacentes (stringIndex: 0=E2/6ª … 5=E4/1ª)
// Se listan de grave a agudo dentro de cada grupo
export const STRING_GROUPS = [
  { strings: [0, 1, 2], label: 'Mi · La · Re'  },  // 6ª · 5ª · 4ª
  { strings: [1, 2, 3], label: 'La · Re · Sol' },  // 5ª · 4ª · 3ª
  { strings: [2, 3, 4], label: 'Re · Sol · Si' },  // 4ª · 3ª · 2ª
  { strings: [3, 4, 5], label: 'Sol · Si · Mi' },  // 3ª · 2ª · 1ª
]

export const STRING_GROUP_LABELS = STRING_GROUPS.map(g => g.label)

const MAX_FRET_SPAN = 4  // distancia máxima entre trastes para que sea tocable

export interface TriadVoicing {
  notes: [Note, Note, Note]
  groupIndex: number   // 0-3 — qué grupo de cuerdas
}

export interface TriadResult {
  rootPitchClass: number
  rootName: string
  type: TriadType
  voicings: TriadVoicing[]
  exists: boolean
}

// ─── Paso 4: Filtro de tocabilidad ───────────────────────────────────────────
// Las notas en traste 0 (cuerda al aire) no se incluyen en el cálculo del span.
function isPlayable(n0: Note, n1: Note, n2: Note): boolean {
  const frets = [n0.fretIndex, n1.fretIndex, n2.fretIndex]
  return Math.max(...frets) - Math.min(...frets) <= MAX_FRET_SPAN
}

// ─── Pasos 2 y 3: Buscar voicings en un grupo de cuerdas ────────────────────
// Para cada combinación de 1 nota por cuerda, verifica que los 3 pitch classes
// de la tríada estén cubiertos (cualquier inversión) y pasa el filtro de span.
function findGroupVoicings(
  notes: Note[],
  neededPcs: Set<number>,
  groupStrings: number[],
  groupIndex: number,
): TriadVoicing[] {
  const notesByString = groupStrings.map(si =>
    notes.filter(n => n.stringIndex === si && n.fretIndex > 0 && neededPcs.has(getMidiNote(n.stringIndex, n.fretIndex) % 12))
  )

  const voicings: TriadVoicing[] = []

  for (const n0 of notesByString[0]) {
    for (const n1 of notesByString[1]) {
      for (const n2 of notesByString[2]) {
        // Los 3 pitch classes de la tríada deben estar cubiertos (uno por cuerda)
        const pcs = new Set([
          getMidiNote(n0.stringIndex, n0.fretIndex) % 12,
          getMidiNote(n1.stringIndex, n1.fretIndex) % 12,
          getMidiNote(n2.stringIndex, n2.fretIndex) % 12,
        ])
        if (pcs.size !== 3) continue

        // Paso 4: filtro de tocabilidad
        if (!isPlayable(n0, n1, n2)) continue

        voicings.push({ notes: [n0, n1, n2], groupIndex })
      }
    }
  }

  return voicings
}

// ─── Detección principal ─────────────────────────────────────────────────────
// Una tríada es "disponible" (chip verde) solo si existe al menos 1 voicing
// tocable en cualquiera de los 4 grupos de cuerdas.
export function detectTriads(notes: Note[]): TriadResult[] {
  const pitchClasses = new Set(notes.map(n => getMidiNote(n.stringIndex, n.fretIndex) % 12))
  const results: TriadResult[] = []

  for (const rootPc of pitchClasses) {
    for (const type of TRIAD_TYPES) {
      const neededPcs = new Set(type.intervals.map(i => (rootPc + i) % 12))

      // Descarte rápido: si faltan pitch classes en el mástil
      if (![...neededPcs].every(pc => pitchClasses.has(pc))) {
        results.push({ rootPitchClass: rootPc, rootName: CHROMATIC_NOTES[rootPc], type, voicings: [], exists: false })
        continue
      }

      // Buscar voicings tocables en los 4 grupos
      const voicings: TriadVoicing[] = STRING_GROUPS.flatMap((g, gi) =>
        findGroupVoicings(notes, neededPcs, g.strings, gi)
      )

      results.push({
        rootPitchClass: rootPc,
        rootName: CHROMATIC_NOTES[rootPc],
        type,
        voicings,
        exists: voicings.length > 0,
      })
    }
  }

  return results
}

// ─── Selección: por cada tónica, 1 voicing por grupo adyacente ───────────────
// Itera sobre TODAS las tónicas del mástil (ordenadas izq→der).
// Para cada tónica y cada grupo de cuerdas, busca el voicing disponible cuyo
// centro de trastes esté más cerca. Ninguna nota se reutiliza entre voicings.
// MAX_DIST evita asignar un voicing demasiado lejos de su tónica local.

const MAX_DIST_FROM_TONIC = 5  // trastes de tolerancia

export function getVoicingsForAllTonics(
  voicings: TriadVoicing[],
  tonicNotes: Note[],
): TriadVoicing[] {
  const usedNoteIds = new Set<string>()
  const result: TriadVoicing[] = []

  const sortedTonics = [...tonicNotes].sort((a, b) => a.fretIndex - b.fretIndex)

  for (const tonic of sortedTonics) {
    for (let gi = 0; gi < STRING_GROUPS.length; gi++) {
      // Voicings de este grupo que no comparten notas con selecciones previas
      const candidates = voicings.filter(v =>
        v.groupIndex === gi &&
        v.notes.every(n => !usedNoteIds.has(n.id))
      )
      if (!candidates.length) continue

      // Solo voicings dentro del rango de esta tónica
      const nearby = candidates.filter(v => {
        const center = v.notes.reduce((s, n) => s + n.fretIndex, 0) / v.notes.length
        return Math.abs(center - tonic.fretIndex) <= MAX_DIST_FROM_TONIC
      })
      if (!nearby.length) continue

      // El más cercano al traste de la tónica
      const best = nearby.reduce((b, v) => {
        const cA = v.notes.reduce((s, n) => s + n.fretIndex, 0) / v.notes.length
        const cB = b.notes.reduce((s, n) => s + n.fretIndex, 0) / b.notes.length
        return Math.abs(cA - tonic.fretIndex) < Math.abs(cB - tonic.fretIndex) ? v : b
      })

      result.push(best)
      best.notes.forEach(n => usedNoteIds.add(n.id))
    }
  }

  return result
}
