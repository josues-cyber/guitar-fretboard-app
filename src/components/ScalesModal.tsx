import { useState } from 'react'
import { SCALE_CATEGORIES, CHROMATIC_NOTES } from '../data/scales'
import type { Scale } from '../data/scales'
import { useFretboardStore } from '../store/fretboardStore'

interface Props {
  onClose: () => void
}

export function ScalesModal({ onClose }: Props) {
  const [rootNote, setRootNote] = useState('A')
  const [selected, setSelected] = useState<{ categoryIdx: number; scaleIdx: number } | null>(null)
  const applyScale = useFretboardStore(s => s.applyScale)

  function handleApply(scale: Scale, catIdx: number, scaleIdx: number) {
    setSelected({ categoryIdx: catIdx, scaleIdx })
    applyScale(rootNote, scale.semitones)
    onClose()
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div>
            <h2 className="text-base font-bold text-white">Escalas</h2>
            <p className="text-xs text-zinc-400 mt-0.5">Selecciona raíz y escala — se aplica al mástil</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>

        {/* Root note selector */}
        <div className="px-5 py-3 border-b border-zinc-800">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Nota raíz</p>
          <div className="flex gap-1.5 flex-wrap">
            {CHROMATIC_NOTES.map(note => (
              <button
                key={note}
                onClick={() => setRootNote(note)}
                className={`
                  w-10 h-9 rounded-lg text-sm font-bold transition-all
                  ${rootNote === note
                    ? 'bg-white text-zinc-900 scale-105'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }
                `}
              >
                {note}
              </button>
            ))}
          </div>
        </div>

        {/* Scale list */}
        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-5">
          {SCALE_CATEGORIES.map((cat, catIdx) => (
            <div key={cat.category}>
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-2">
                {cat.category}
              </h3>
              <div className="grid grid-cols-2 gap-1.5">
                {cat.scales.map((scale, scaleIdx) => {
                  const isSelected = selected?.categoryIdx === catIdx && selected?.scaleIdx === scaleIdx
                  return (
                    <button
                      key={scale.name}
                      onClick={() => handleApply(scale, catIdx, scaleIdx)}
                      className={`
                        flex flex-col items-start px-3 py-2.5 rounded-lg text-left transition-all
                        ${isSelected
                          ? 'bg-indigo-600 text-white ring-1 ring-indigo-400'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                        }
                      `}
                    >
                      <span className="text-sm font-medium leading-tight">
                        {rootNote} {scale.name}
                      </span>
                      <span className="text-[10px] text-zinc-400 mt-0.5 font-mono">
                        {scale.semitones.join(' – ')}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
