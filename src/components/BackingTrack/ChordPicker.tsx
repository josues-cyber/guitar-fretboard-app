import { useState } from 'react'
import { CHROMATIC_NOTES } from '../../data/scales'
import { CHORD_QUALITIES } from '../../utils/chordUtils'
import type { ChordQuality } from '../../types'

interface Props {
  measure: number
  beat: number
  existingRoot?: string
  existingQuality?: ChordQuality
  onAssign: (root: string, quality: ChordQuality) => void
  onRemove: () => void
  onClose: () => void
}

export function ChordPicker({ measure, beat, existingRoot, existingQuality, onAssign, onRemove, onClose }: Props) {
  const [root, setRoot] = useState(existingRoot ?? 'C')
  const [quality, setQuality] = useState<ChordQuality>(existingQuality ?? 'M')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      {/* backdrop */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative w-full max-w-lg bg-zinc-900 border border-zinc-700 rounded-t-2xl p-5 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-widest">Compás {measure} · Tiempo {beat}</p>
            <p className="text-sm font-bold text-white mt-0.5">
              {root}{CHORD_QUALITIES.find(q => q.quality === quality)?.symbol} — vista previa
            </p>
          </div>
          <button onClick={onClose} className="p-1 text-zinc-400 hover:text-white transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Root selector */}
        <p className="text-[11px] text-zinc-500 uppercase tracking-widest mb-2">Nota raíz</p>
        <div className="grid grid-cols-6 gap-1.5 mb-4">
          {CHROMATIC_NOTES.map(note => (
            <button
              key={note}
              onClick={() => setRoot(note)}
              className={`
                py-2 rounded text-sm font-bold transition-all
                ${root === note
                  ? 'bg-indigo-600 text-white scale-105'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }
              `}
            >
              {note}
            </button>
          ))}
        </div>

        {/* Quality selector */}
        <p className="text-[11px] text-zinc-500 uppercase tracking-widest mb-2">Calidad / Tipo</p>
        <div className="grid grid-cols-7 gap-1.5 mb-5">
          {CHORD_QUALITIES.map(({ quality: q, label }) => (
            <button
              key={q}
              onClick={() => setQuality(q)}
              className={`
                py-2 rounded text-[11px] font-semibold transition-all leading-tight
                ${quality === q
                  ? 'bg-indigo-600 text-white scale-105'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => { onAssign(root, quality); onClose() }}
            className="flex-1 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors"
          >
            Asignar acorde
          </button>
          {existingRoot && (
            <button
              onClick={() => { onRemove(); onClose() }}
              className="px-4 py-2.5 rounded-lg bg-zinc-800 hover:bg-red-900 text-zinc-400 hover:text-red-300 font-semibold text-sm transition-colors"
            >
              Quitar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
