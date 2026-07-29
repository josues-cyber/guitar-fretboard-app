import { useState } from 'react'
import { CHORD_VOICINGS, CHORD_VOICING_ROOTS } from '../data/chordVoicings'
import type { ChordVoicing } from '../data/chordVoicings'
import { useFretboardStore } from '../store/fretboardStore'

interface Props {
  onClose: () => void
}

const QUALITY_ORDER = ['M', 'm', '7', 'm7', 'maj7', 'm7b5', '°', 'dim7', '+', 'aug7', 'sus2', 'sus4']

function ChordDiagram({ voicing }: { voicing: ChordVoicing }) {
  const fretNumbers = voicing.positions.filter(p => p.fretIndex > 0).map(p => p.fretIndex)
  const minFret = fretNumbers.length > 0 ? Math.min(...fretNumbers) : 1
  const maxFret = fretNumbers.length > 0 ? Math.max(...fretNumbers) : 1
  const startFret = maxFret <= 4 ? 1 : minFret
  const FRET_ROWS = 4
  const STRINGS = 6

  return (
    <div className="flex flex-col items-center select-none">
      {/* Open / muted indicators */}
      <div className="flex">
        {Array.from({ length: STRINGS }).map((_, si) => {
          const isMuted = voicing.muteStrings.includes(si)
          const isOpen = voicing.positions.some(p => p.stringIndex === si && p.fretIndex === 0)
          return (
            <div key={si} className="w-[18px] flex justify-center">
              <span className="text-[9px] leading-none text-zinc-400 font-bold">
                {isMuted ? '×' : isOpen ? 'o' : ''}
              </span>
            </div>
          )
        })}
      </div>

      {/* Fret grid */}
      <div className="relative" style={{ width: STRINGS * 18 }}>
        {/* Nut or position indicator */}
        <div
          className={`w-full ${startFret === 1 ? 'h-[3px] bg-zinc-300' : 'h-px bg-zinc-600'} mb-0`}
        />
        {Array.from({ length: FRET_ROWS }).map((_, fi) => {
          const fret = startFret + fi
          return (
            <div key={fi} className="flex border-b border-zinc-600 relative" style={{ height: 16 }}>
              {/* Vertical string lines */}
              {Array.from({ length: STRINGS }).map((_, si) => {
                const pos = voicing.positions.find(p => p.stringIndex === si && p.fretIndex === fret)
                return (
                  <div key={si} className="relative flex items-center justify-center" style={{ width: 18 }}>
                    {/* String line */}
                    <div className="absolute inset-0 flex items-center pointer-events-none">
                      <div className="mx-auto w-px h-full bg-zinc-600" />
                    </div>
                    {pos && (
                      <div className="relative z-10 w-[13px] h-[13px] rounded-full bg-white flex items-center justify-center">
                        <span className="text-[8px] font-bold text-zinc-900 leading-none">
                          {pos.finger > 0 ? pos.finger : ''}
                        </span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      {startFret > 1 && (
        <span className="text-[9px] text-zinc-500 mt-0.5">{startFret}fr</span>
      )}
    </div>
  )
}

export function ChordsModal({ onClose }: Props) {
  const [selectedRoot, setSelectedRoot] = useState('E')
  const applyChordVoicing = useFretboardStore(s => s.applyChordVoicing)

  const filtered = CHORD_VOICINGS
    .filter(v => v.root === selectedRoot)
    .sort((a, b) => QUALITY_ORDER.indexOf(a.quality) - QUALITY_ORDER.indexOf(b.quality))

  function handleApply(voicing: ChordVoicing) {
    applyChordVoicing(voicing)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div>
            <h2 className="text-base font-bold text-white">Acordes</h2>
            <p className="text-xs text-zinc-400 mt-0.5">Selecciona tónica — el acorde se aplica al mástil</p>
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
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Tónica</p>
          <div className="flex gap-1.5 flex-wrap">
            {CHORD_VOICING_ROOTS.map(root => (
              <button
                key={root}
                onClick={() => setSelectedRoot(root)}
                className={`
                  w-10 h-9 rounded-lg text-sm font-bold transition-all
                  ${selectedRoot === root
                    ? 'bg-white text-zinc-900 scale-105'
                    : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }
                `}
              >
                {root}
              </button>
            ))}
          </div>
        </div>

        {/* Voicings grid */}
        <div className="overflow-y-auto flex-1 px-5 py-4">
          {filtered.length === 0 ? (
            <p className="text-zinc-500 text-sm text-center py-8">
              No hay digitaciones para {selectedRoot} todavía.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filtered.map(voicing => (
                <button
                  key={voicing.id}
                  onClick={() => handleApply(voicing)}
                  className="flex flex-col items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-500 rounded-xl p-3 transition-all group"
                >
                  <span className="text-sm font-semibold text-zinc-200 group-hover:text-white">
                    {voicing.label}
                  </span>
                  <ChordDiagram voicing={voicing} />
                  <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400">
                    {voicing.positions.map(p => p.interval).join(' – ')}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
