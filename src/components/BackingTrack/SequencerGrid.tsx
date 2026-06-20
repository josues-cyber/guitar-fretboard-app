import { useState } from 'react'
import { useSequencerStore } from '../../store/sequencerStore'
import { ChordPicker } from './ChordPicker'
import { chordLabel } from '../../utils/chordUtils'
import type { ChordQuality } from '../../types'

export function SequencerGrid() {
  const {
    timeSignature,
    totalMeasures,
    chordsTimeline,
    currentPosition,
    playbackState,
    setTotalMeasures,
    setChordAt,
    removeChordAt,
  } = useSequencerStore()

  const [picker, setPicker] = useState<{ measure: number; beat: number } | null>(null)

  const beatsPerMeasure = timeSignature[0]

  function getChord(measure: number, beat: number) {
    return chordsTimeline.find(c => c.measure === measure && c.beat === beat)
  }

  function isActive(measure: number, beat: number) {
    if (playbackState !== 'playing' || !currentPosition) return false
    return currentPosition.measure === measure && currentPosition.beat === beat
  }

  const pickerChord = picker ? getChord(picker.measure, picker.beat) : undefined

  return (
    <div className="flex flex-col gap-2">
      {/* Scrollable grid */}
      <div className="overflow-x-auto pb-1">
        <div className="flex gap-2 min-w-max">
          {Array.from({ length: totalMeasures }, (_, mi) => {
            const measure = mi + 1
            return (
              <div key={measure} className="flex flex-col gap-1">
                {/* Measure label */}
                <div className="text-[10px] text-zinc-600 text-center font-mono px-1">{measure}</div>

                {/* Beat cells row */}
                <div className="flex gap-0.5">
                  {Array.from({ length: beatsPerMeasure }, (_, bi) => {
                    const beat = bi + 1
                    const chord = getChord(measure, beat)
                    const active = isActive(measure, beat)

                    return (
                      <button
                        key={beat}
                        onClick={() => setPicker({ measure, beat })}
                        className={`
                          w-14 h-16 rounded-lg border text-center flex flex-col items-center justify-center gap-0.5
                          transition-all cursor-pointer group
                          ${active
                            ? 'bg-yellow-500/20 border-yellow-400 shadow-lg shadow-yellow-500/20'
                            : chord
                              ? 'bg-indigo-900/60 border-indigo-600 hover:bg-indigo-800/70'
                              : 'bg-zinc-800/50 border-zinc-700/50 border-dashed hover:border-zinc-500 hover:bg-zinc-800'
                          }
                        `}
                      >
                        {chord ? (
                          <>
                            <span className={`text-xs font-bold leading-none ${active ? 'text-yellow-300' : 'text-indigo-200'}`}>
                              {chordLabel(chord.root, chord.quality)}
                            </span>
                            <span className="text-[9px] text-zinc-500">t{beat}</span>
                          </>
                        ) : (
                          <>
                            <span className="text-zinc-700 group-hover:text-zinc-500 transition-colors text-lg leading-none">+</span>
                            <span className="text-[9px] text-zinc-700">t{beat}</span>
                          </>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}

          {/* Add / remove measure buttons */}
          <div className="flex flex-col justify-end gap-1 pb-0.5">
            <button
              onClick={() => setTotalMeasures(totalMeasures + 1)}
              title="Agregar compás"
              className="w-7 h-16 rounded-lg border border-dashed border-zinc-700 text-zinc-600 hover:border-zinc-400 hover:text-zinc-300 transition-colors text-lg flex items-center justify-center"
            >
              +
            </button>
          </div>
          {totalMeasures > 1 && (
            <div className="flex flex-col justify-end gap-1 pb-0.5">
              <button
                onClick={() => setTotalMeasures(totalMeasures - 1)}
                title="Quitar último compás"
                className="w-7 h-16 rounded-lg border border-dashed border-zinc-700 text-zinc-600 hover:border-red-700 hover:text-red-400 transition-colors text-lg flex items-center justify-center"
              >
                −
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chord Picker modal */}
      {picker && (
        <ChordPicker
          measure={picker.measure}
          beat={picker.beat}
          existingRoot={pickerChord?.root}
          existingQuality={pickerChord?.quality}
          onAssign={(root, quality: ChordQuality) => setChordAt(picker.measure, picker.beat, root, quality)}
          onRemove={() => removeChordAt(picker.measure, picker.beat)}
          onClose={() => setPicker(null)}
        />
      )}
    </div>
  )
}
