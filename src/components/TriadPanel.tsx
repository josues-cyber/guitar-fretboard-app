import { useMemo } from 'react'
import { useFretboardStore } from '../store/fretboardStore'
import { detectTriads, getVoicingsForAllTonics, TRIAD_TYPES, STRING_GROUP_LABELS } from '../utils/triadUtils'
import type { TriadType } from '../utils/triadUtils'

export function TriadPanel() {
  const notes = useFretboardStore(s => s.notes)
  const applyTriadConnections = useFretboardStore(s => s.applyTriadConnections)
  const clearConnections = useFretboardStore(s => s.clearConnections)

  const tonicNotes = useMemo(() => notes.filter(n => n.interval === 'R'), [notes])
  const allResults = useMemo(() => detectTriads(notes), [notes])

  // Raíces activas únicas, ordenadas cromáticamente
  const activeRoots = useMemo(() => {
    const pcs = new Set(allResults.map(r => r.rootPitchClass))
    return [...pcs].sort((a, b) => a - b)
  }, [allResults])

  if (notes.length < 3) {
    return (
      <p className="text-[11px] text-zinc-600 italic">
        Coloca al menos 3 notas para detectar tríadas
      </p>
    )
  }

  function getResult(rootPc: number, type: TriadType) {
    return allResults.find(r => r.rootPitchClass === rootPc && r.type.name === type.name)
  }

  function handleTriadClick(rootPc: number, type: TriadType) {
    const result = getResult(rootPc, type)
    if (!result?.exists) return
    const selected = getVoicingsForAllTonics(result.voicings, tonicNotes)
    applyTriadConnections(selected.map(v => v.notes.map(n => n.id)))
  }

  return (
    <div className="space-y-3">
      {TRIAD_TYPES.map(type => {
        const existingCount = allResults.filter(r => r.type.name === type.name && r.exists).length
        return (
          <div key={type.name}>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest w-20 shrink-0">
                {type.name}
              </span>
              <span className="text-[10px] text-zinc-600 font-mono">{type.symbol}</span>
              {existingCount === 0 && (
                <span className="text-[10px] text-zinc-700 italic ml-auto">—</span>
              )}
            </div>

            <div className="flex flex-wrap gap-1">
              {activeRoots.map(rootPc => {
                const result = getResult(rootPc, type)
                const exists = result?.exists ?? false
                const voicingCount = result?.voicings.length ?? 0
                return (
                  <button
                    key={rootPc}
                    disabled={!exists}
                    onClick={() => handleTriadClick(rootPc, type)}
                    title={exists
                      ? `${result?.rootName} ${type.symbol} — ${voicingCount} voicing${voicingCount !== 1 ? 's' : ''}\nGrupos: ${STRING_GROUP_LABELS.filter((_, gi) => result?.voicings.some(v => v.groupIndex === gi)).join(', ')}`
                      : undefined
                    }
                    className={`
                      px-2 py-0.5 rounded text-[11px] font-semibold transition-all
                      ${exists
                        ? 'bg-emerald-900 text-emerald-300 hover:bg-emerald-700 hover:scale-105 cursor-pointer'
                        : 'bg-zinc-800/30 text-zinc-700 cursor-not-allowed'
                      }
                    `}
                  >
                    {result?.rootName}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}

      <button
        onClick={clearConnections}
        className="w-full py-1.5 mt-1 rounded text-[11px] text-zinc-500 hover:text-white bg-zinc-800/50 hover:bg-zinc-700 transition-colors"
      >
        Limpiar conexiones
      </button>
    </div>
  )
}
