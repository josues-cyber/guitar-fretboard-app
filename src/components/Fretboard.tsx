import { GuitarString } from './GuitarString'
import { ConnectionLayer } from './ConnectionLayer'
import { useFretboard } from '../hooks/useFretboard'
import { useFretboardStore } from '../store/fretboardStore'
import { INLAY_FRETS } from '../types'

export function Fretboard() {
  const { config } = useFretboardStore()
  const {
    fretboardRef,
    notes,
    connections,
    pendingConnectionFrom,
    handleFretClick,
  } = useFretboard()

  const { stringCount, fretCount, tuning } = config

  return (
    <div className="w-full overflow-x-auto pb-2">
      {/* Fret numbers header */}
      <div className="flex flex-row mb-1 pl-0">
        <div style={{ width: 28, minWidth: 28 }} className="text-center text-[10px] text-zinc-500">0</div>
        {Array.from({ length: fretCount }, (_, i) => (
          <div
            key={i + 1}
            style={{ width: 52, minWidth: 52 }}
            className={`text-center text-[10px] ${INLAY_FRETS.has(i + 1) ? 'text-zinc-300 font-semibold' : 'text-zinc-600'}`}
          >
            {i + 1}
          </div>
        ))}
      </div>

      {/* Main fretboard */}
      <div className="flex flex-row">
        {/* Tuning labels — rendered high e (top) → low E (bottom) */}
        <div className="flex flex-col mr-2">
          {Array.from({ length: stringCount }, (_, i) => {
            const stringIndex = stringCount - 1 - i
            return (
              <div
                key={stringIndex}
                className="flex items-center justify-end pr-1 text-xs font-mono text-zinc-400"
                style={{ height: 40 }}
              >
                {tuning[stringIndex]}
              </div>
            )
          })}
        </div>

        {/* Strings + frets — high e on top, low E on bottom */}
        <div
          ref={fretboardRef}
          className="relative rounded-sm"
          style={{ backgroundColor: '#0d1117' }}
        >
          {Array.from({ length: stringCount }, (_, i) => {
            const stringIndex = stringCount - 1 - i
            return (
              <GuitarString
                key={stringIndex}
                stringIndex={stringIndex}
                fretCount={fretCount}
                notes={notes}
                pendingConnectionFrom={pendingConnectionFrom}
                onFretClick={handleFretClick}
                isFirst={i === 0}
                isLast={i === stringCount - 1}
              />
            )
          })}

          <ConnectionLayer
            connections={connections}
            notes={notes}
            containerRef={fretboardRef}
            stringCount={stringCount}
          />
        </div>
      </div>
    </div>
  )
}
