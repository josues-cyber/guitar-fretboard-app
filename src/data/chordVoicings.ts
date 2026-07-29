import type { Interval, ChordQuality } from '../types'

export interface VoicingNote {
  stringIndex: number  // 0 = low E, 5 = high e
  fretIndex: number    // 0 = open
  finger: number       // 0 = open/no finger, 1=index 2=middle 3=ring 4=pinky
  interval: Interval
}

export interface ChordVoicing {
  id: string
  root: string
  quality: ChordQuality
  label: string
  positions: VoicingNote[]
  muteStrings: number[]
}

// Standard tuning: s0=E2, s1=A2, s2=D3, s3=G3, s4=B3, s5=E4
export const CHORD_VOICINGS: ChordVoicing[] = [
  // ─── E ───────────────────────────────────────────────────────────────────────
  {
    id: 'E-M-open', root: 'E', quality: 'M', label: 'E (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 2, fretIndex: 2, finger: 3, interval: 'R'  },
      { stringIndex: 3, fretIndex: 1, finger: 1, interval: '3'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },
  {
    id: 'E-m-open', root: 'E', quality: 'm', label: 'Em (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 2, fretIndex: 2, finger: 3, interval: 'R'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'b3' },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },
  {
    id: 'E-7-open', root: 'E', quality: '7', label: 'E7 (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'b7' },
      { stringIndex: 3, fretIndex: 1, finger: 1, interval: '3'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },
  {
    id: 'E-m7-open', root: 'E', quality: 'm7', label: 'Em7 (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'b7' },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'b3' },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },

  // ─── A ───────────────────────────────────────────────────────────────────────
  {
    id: 'A-M-open', root: 'A', quality: 'M', label: 'A (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: 'R'  },
      { stringIndex: 4, fretIndex: 2, finger: 3, interval: '3'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'A-m-open', root: 'A', quality: 'm', label: 'Am (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 3, fretIndex: 2, finger: 3, interval: 'R'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: 'b3' },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'A-7-open', root: 'A', quality: '7', label: 'A7 (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'b7' },
      { stringIndex: 4, fretIndex: 2, finger: 2, interval: '3'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'A-m7-open', root: 'A', quality: 'm7', label: 'Am7 (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'b7' },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: 'b3' },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },

  // ─── D ───────────────────────────────────────────────────────────────────────
  {
    id: 'D-M-open', root: 'D', quality: 'M', label: 'D (abierto)',
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 5, fretIndex: 2, finger: 2, interval: '3'  },
    ],
    muteStrings: [0, 1],
  },
  {
    id: 'D-m-open', root: 'D', quality: 'm', label: 'Dm (abierto)',
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 5, fretIndex: 1, finger: 1, interval: 'b3' },
    ],
    muteStrings: [0, 1],
  },
  {
    id: 'D-7-open', root: 'D', quality: '7', label: 'D7 (abierto)',
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: 'b7' },
      { stringIndex: 5, fretIndex: 2, finger: 3, interval: '3'  },
    ],
    muteStrings: [0, 1],
  },
  {
    id: 'D-m7-open', root: 'D', quality: 'm7', label: 'Dm7 (abierto)',
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: 'b7' },
      { stringIndex: 5, fretIndex: 1, finger: 1, interval: 'b3' },
    ],
    muteStrings: [0, 1],
  },

  // ─── G ───────────────────────────────────────────────────────────────────────
  {
    id: 'G-M-open', root: 'G', quality: 'M', label: 'G (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 3, finger: 2, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 1, interval: '3'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '3'  },
      { stringIndex: 5, fretIndex: 3, finger: 3, interval: 'R'  },
    ],
    muteStrings: [],
  },
  {
    id: 'G-7-open', root: 'G', quality: '7', label: 'G7 (abierto)',
    positions: [
      { stringIndex: 0, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '3'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '3'  },
      { stringIndex: 5, fretIndex: 1, finger: 1, interval: 'b7' },
    ],
    muteStrings: [],
  },

  // ─── C ───────────────────────────────────────────────────────────────────────
  {
    id: 'C-M-open', root: 'C', quality: 'M', label: 'C (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 2, interval: '3'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: 'R'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '3'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'C-maj7-open', root: 'C', quality: 'maj7', label: 'Cmaj7 (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 2, interval: '3'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '7'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '3'  },
    ],
    muteStrings: [0],
  },

  // ─── F ───────────────────────────────────────────────────────────────────────
  {
    id: 'F-M-barre1', root: 'F', quality: 'M', label: 'F (cejilla 1ª)',
    positions: [
      { stringIndex: 0, fretIndex: 1, finger: 1, interval: 'R'  },
      { stringIndex: 1, fretIndex: 3, finger: 3, interval: '5'  },
      { stringIndex: 2, fretIndex: 3, finger: 4, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: '3'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: '5'  },
      { stringIndex: 5, fretIndex: 1, finger: 1, interval: 'R'  },
    ],
    muteStrings: [],
  },

  // ─── Sus (E) ─────────────────────────────────────────────────────────────────
  {
    id: 'E-sus4-open', root: 'E', quality: 'sus4', label: 'Esus4 (abierto)',
    // E sus4 = E A B  (022200)
    // s3: G+2=A (4)  s1: A+2=B (5)  s2: D+2=E (R)
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: '5'  },
      { stringIndex: 2, fretIndex: 2, finger: 3, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 4, interval: '4'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },
  {
    id: 'E-sus2-open', root: 'E', quality: 'sus2', label: 'Esus2 (abierto)',
    // E sus2 = E F# B  (024400)
    // s1:A+2=B(5) s2:D+4=F#(2) s3:G+4=B(5) s4:B open(5) s5:E open(R)
    positions: [
      { stringIndex: 0, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 1, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 2, fretIndex: 4, finger: 4, interval: '2'  },
      { stringIndex: 3, fretIndex: 4, finger: 3, interval: '5'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: 'R'  },
    ],
    muteStrings: [],
  },

  // ─── Sus (A) ─────────────────────────────────────────────────────────────────
  {
    id: 'A-sus2-open', root: 'A', quality: 'sus2', label: 'Asus2 (abierto)',
    // A sus2 = A B E  (x02200)
    // s2:D+2=E(5) s3:G+2=A(R) s4:B open(2) s5:E open(5)
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: 'R'  },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: '2'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'A-sus4-open', root: 'A', quality: 'sus4', label: 'Asus4 (abierto)',
    // A sus4 = A D E  (x02230)
    // s2:D+2=E(5) s3:G+2=A(R) s4:B+3=D(4) s5:E open(5)
    positions: [
      { stringIndex: 1, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 2, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 3, fretIndex: 2, finger: 2, interval: 'R'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: '4'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '5'  },
    ],
    muteStrings: [0],
  },

  // ─── Sus (D) ─────────────────────────────────────────────────────────────────
  {
    id: 'D-sus2-open', root: 'D', quality: 'sus2', label: 'Dsus2 (abierto)',
    // D sus2 = D E A  (xx0230)
    // s2:D open(R) s3:G+2=A(5) s4:B+3=D(R) s5:E open(2)
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 5, fretIndex: 0, finger: 0, interval: '2'  },
    ],
    muteStrings: [0, 1],
  },
  {
    id: 'D-sus4-open', root: 'D', quality: 'sus4', label: 'Dsus4 (abierto)',
    // D sus4 = D G A  (xx0233)
    // s2:D open(R) s3:G+2=A(5) s4:B+3=D(R) s5:E+3=G(4)
    positions: [
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 3, fretIndex: 2, finger: 1, interval: '5'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 5, fretIndex: 3, finger: 4, interval: '4'  },
    ],
    muteStrings: [0, 1],
  },

  // ─── Sus (G) ─────────────────────────────────────────────────────────────────
  {
    id: 'G-sus2-open', root: 'G', quality: 'sus2', label: 'Gsus2 (abierto)',
    // G sus2 = G A D  (3x0233)
    // s0:E+3=G(R) s2:D open(5) s3:G+2=A(2) s4:B+3=D(5) s5:E+3=G(R)
    positions: [
      { stringIndex: 0, fretIndex: 3, finger: 2, interval: 'R'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 3, fretIndex: 2, finger: 1, interval: '2'  },
      { stringIndex: 4, fretIndex: 3, finger: 3, interval: '5'  },
      { stringIndex: 5, fretIndex: 3, finger: 4, interval: 'R'  },
    ],
    muteStrings: [1],
  },
  {
    id: 'G-sus4-open', root: 'G', quality: 'sus4', label: 'Gsus4 (abierto)',
    // G sus4 = G C D  (3x0013)
    // s0:E+3=G(R) s2:D open(5) s3:G open(R) s4:B+1=C(4) s5:E+3=G(R)
    positions: [
      { stringIndex: 0, fretIndex: 3, finger: 3, interval: 'R'  },
      { stringIndex: 2, fretIndex: 0, finger: 0, interval: '5'  },
      { stringIndex: 3, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 4, fretIndex: 1, finger: 1, interval: '4'  },
      { stringIndex: 5, fretIndex: 3, finger: 4, interval: 'R'  },
    ],
    muteStrings: [1],
  },

  // ─── B ───────────────────────────────────────────────────────────────────────
  {
    id: 'B-7-open', root: 'B', quality: '7', label: 'B7 (abierto)',
    positions: [
      { stringIndex: 1, fretIndex: 2, finger: 2, interval: 'R'  },
      { stringIndex: 2, fretIndex: 1, finger: 1, interval: '3'  },
      { stringIndex: 3, fretIndex: 2, finger: 3, interval: 'b7' },
      { stringIndex: 4, fretIndex: 0, finger: 0, interval: 'R'  },
      { stringIndex: 5, fretIndex: 2, finger: 4, interval: '5'  },
    ],
    muteStrings: [0],
  },
  {
    id: 'B-m-barre2', root: 'B', quality: 'm', label: 'Bm (cejilla 2ª)',
    positions: [
      { stringIndex: 1, fretIndex: 2, finger: 1, interval: 'R'  },
      { stringIndex: 2, fretIndex: 4, finger: 3, interval: '5'  },
      { stringIndex: 3, fretIndex: 4, finger: 4, interval: 'R'  },
      { stringIndex: 4, fretIndex: 3, finger: 2, interval: 'b3' },
      { stringIndex: 5, fretIndex: 2, finger: 1, interval: '5'  },
    ],
    muteStrings: [0],
  },
]

export const CHORD_VOICING_ROOTS = [...new Set(CHORD_VOICINGS.map(v => v.root))]
