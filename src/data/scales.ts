export interface Scale {
  name: string
  semitones: number[]  // intervals from root in semitones (0-11)
}

export interface ScaleCategory {
  category: string
  scales: Scale[]
}

export const CHROMATIC_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

export const SCALE_CATEGORIES: ScaleCategory[] = [
  {
    category: 'Pentatónicas',
    scales: [
      { name: 'Pentatónica Mayor',   semitones: [0, 2, 4, 7, 9] },
      { name: 'Pentatónica Menor',   semitones: [0, 3, 5, 7, 10] },
      { name: 'Blues (Menor)',       semitones: [0, 3, 5, 6, 7, 10] },
      { name: 'Blues (Mayor)',       semitones: [0, 2, 3, 4, 7, 9] },
    ],
  },
  {
    category: 'Mayor / Menor',
    scales: [
      { name: 'Mayor (Jónica)',         semitones: [0, 2, 4, 5, 7, 9, 11] },
      { name: 'Menor Natural (Eólica)', semitones: [0, 2, 3, 5, 7, 8, 10] },
      { name: 'Menor Armónica',         semitones: [0, 2, 3, 5, 7, 8, 11] },
      { name: 'Menor Melódica',         semitones: [0, 2, 3, 5, 7, 9, 11] },
    ],
  },
  {
    category: 'Modos Griegos',
    scales: [
      { name: 'Dórica',     semitones: [0, 2, 3, 5, 7, 9, 10] },
      { name: 'Frigia',     semitones: [0, 1, 3, 5, 7, 8, 10] },
      { name: 'Lidia',      semitones: [0, 2, 4, 6, 7, 9, 11] },
      { name: 'Mixolidia',  semitones: [0, 2, 4, 5, 7, 9, 10] },
      { name: 'Locria',     semitones: [0, 1, 3, 5, 6, 8, 10] },
    ],
  },
  {
    category: 'Simétricas',
    scales: [
      { name: 'Disminuida (Tono-Semitono)', semitones: [0, 2, 3, 5, 6, 8, 9, 11] },
      { name: 'Disminuida (Semi-Tono)',     semitones: [0, 1, 3, 4, 6, 7, 9, 10] },
      { name: 'Tonos enteros',              semitones: [0, 2, 4, 6, 8, 10] },
      { name: 'Aumentada',                  semitones: [0, 3, 4, 7, 8, 11] },
    ],
  },
  {
    category: 'Jazz',
    scales: [
      { name: 'Jazz Menor (Melódica asc.)', semitones: [0, 2, 3, 5, 7, 9, 11] },
      { name: 'Lidia Dominante',            semitones: [0, 2, 4, 6, 7, 9, 10] },
      { name: 'Mixolidia b6',               semitones: [0, 2, 4, 5, 7, 8, 10] },
      { name: 'Locria #2',                  semitones: [0, 2, 3, 5, 6, 8, 10] },
      { name: 'Alterada (Super Locria)',     semitones: [0, 1, 3, 4, 6, 8, 10] },
      { name: 'Bebop Dominante',            semitones: [0, 2, 4, 5, 7, 9, 10, 11] },
      { name: 'Bebop Mayor',                semitones: [0, 2, 4, 5, 7, 8, 9, 11] },
    ],
  },
  {
    category: 'Exóticas',
    scales: [
      { name: 'Frigia Dominante',   semitones: [0, 1, 4, 5, 7, 8, 10] },
      { name: 'Húngara Menor',      semitones: [0, 2, 3, 6, 7, 8, 11] },
      { name: 'Húngara Mayor',      semitones: [0, 3, 4, 6, 7, 9, 10] },
      { name: 'Doble Armónica',     semitones: [0, 1, 4, 5, 7, 8, 11] },
      { name: 'Napolitana Mayor',   semitones: [0, 1, 3, 5, 7, 9, 11] },
      { name: 'Napolitana Menor',   semitones: [0, 1, 3, 5, 7, 8, 11] },
      { name: 'Persa',              semitones: [0, 1, 4, 5, 6, 8, 11] },
      { name: 'Árabe (Hijaz)',      semitones: [0, 2, 3, 6, 7, 8, 10] },
      { name: 'Enigmática',         semitones: [0, 1, 4, 6, 8, 10, 11] },
      { name: 'Prometeo',           semitones: [0, 2, 4, 6, 9, 10] },
    ],
  },
]
