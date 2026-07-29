import { useFretboardStore } from '../store/fretboardStore'
import { ALL_INTERVALS, COLOR_PALETTE } from '../types'
import type { Interval } from '../types'
import { TriadPanel } from './TriadPanel'

const FINGER_OPTIONS = [
  { value: 0, label: '0' },
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' },
  { value: 4, label: '4' },
]

const FINGER_NAMES: Record<number, string> = {
  0: 'al aire',
  1: 'índice',
  2: 'medio',
  3: 'anular',
  4: 'meñique',
}

export function ControlsPanel() {
  const {
    activeInterval,
    activeColor,
    activeFinger,
    connectionMode,
    labelMode,
    notes,
    connections,
    setActiveInterval,
    setActiveColor,
    setActiveFinger,
    setConnectionMode,
    setLabelMode,
    clearFretboard,
    clearConnections,
  } = useFretboardStore()

  const hasTonicOnBoard = notes.some(n => n.interval === 'R')

  return (
    <aside className="flex flex-col gap-5 w-64 shrink-0 bg-zinc-900 border border-zinc-800 rounded-xl p-4">

      {/* Auto-detect badge */}
      {hasTonicOnBoard && (
        <div className="flex items-center gap-2 bg-emerald-950 border border-emerald-700 rounded-lg px-3 py-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <p className="text-[11px] text-emerald-300 leading-tight">
            Auto-intervalo activo — se calcula desde la tónica
          </p>
        </div>
      )}

      {/* Label mode toggle */}
      <section>
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Mostrar en nota</h3>
        <div className="flex rounded-lg overflow-hidden border border-zinc-700">
          <button
            onClick={() => setLabelMode('interval')}
            className={`flex-1 py-1.5 text-xs font-semibold transition-colors
              ${labelMode === 'interval'
                ? 'bg-zinc-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
              }
            `}
          >
            Intervalo
          </button>
          <button
            onClick={() => setLabelMode('finger')}
            className={`flex-1 py-1.5 text-xs font-semibold transition-colors border-l border-zinc-700
              ${labelMode === 'finger'
                ? 'bg-zinc-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
              }
            `}
          >
            Dedo
          </button>
        </div>
        {labelMode === 'finger' && (
          <>
            <div className="grid grid-cols-5 gap-1.5 mt-2">
              {FINGER_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setActiveFinger(value)}
                  title={FINGER_NAMES[value]}
                  className={`
                    h-8 rounded text-xs font-bold transition-all border
                    ${activeFinger === value
                      ? 'bg-zinc-600 border-white text-white scale-105'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white'
                    }
                  `}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-zinc-500 mt-1">
              Dedo {FINGER_NAMES[activeFinger]} — las notas nuevas lo muestran.
              En el traste 0 se marca 0 (al aire).
            </p>
          </>
        )}
      </section>

      {/* Color picker — principal */}
      <section>
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Color de nota</h3>

        {/* Preview de color activo */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-full border-2 border-white/20 shadow-lg shrink-0"
            style={{ backgroundColor: activeColor }}
          />
          <div className="flex-1">
            <p className="text-xs text-zinc-300 font-mono">{activeColor.toUpperCase()}</p>
            <label className="text-[10px] text-zinc-500">color activo</label>
          </div>
          <input
            type="color"
            value={activeColor}
            onChange={e => setActiveColor(e.target.value)}
            className="w-9 h-9 rounded-lg cursor-pointer border-0 bg-transparent"
            title="Selector personalizado"
          />
        </div>

        {/* Paleta rápida */}
        <div className="grid grid-cols-6 gap-1.5">
          {COLOR_PALETTE.map(color => (
            <button
              key={color}
              onClick={() => setActiveColor(color)}
              className={`
                w-8 h-8 rounded-full border-2 transition-transform
                ${activeColor === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'}
              `}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </section>

      {/* Interval selector */}
      <section>
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">
          Intervalo manual
          {hasTonicOnBoard && <span className="ml-2 text-emerald-500 normal-case font-normal">(auto)</span>}
        </h3>
        <div className="grid grid-cols-4 gap-1.5">
          {ALL_INTERVALS.map((interval: Interval) => (
            <button
              key={interval}
              onClick={() => setActiveInterval(interval)}
              className={`
                h-8 rounded text-xs font-bold transition-all border
                ${activeInterval === interval
                  ? 'bg-zinc-600 border-white text-white scale-105'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white'
                }
              `}
            >
              {interval}
            </button>
          ))}
        </div>
      </section>

      {/* Connection mode manual */}
      <section>
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Conexión manual</h3>
        <button
          onClick={() => setConnectionMode(!connectionMode)}
          className={`
            w-full py-2 rounded text-sm font-semibold transition-all
            ${connectionMode
              ? 'bg-blue-500 text-white ring-2 ring-blue-300'
              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }
          `}
        >
          {connectionMode ? 'Modo conexión ACTIVO' : 'Modo conexión'}
        </button>
        {connectionMode && (
          <p className="text-[11px] text-blue-300 mt-1">
            Haz clic en dos notas para conectarlas
          </p>
        )}
        {connections.length > 0 && (
          <button
            onClick={clearConnections}
            className="w-full py-1.5 mt-1.5 rounded text-xs text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition-colors"
          >
            Limpiar conexiones ({connections.length})
          </button>
        )}
      </section>

      {/* Triads */}
      <section>
        <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-2">Tríadas</h3>
        <TriadPanel />
      </section>

      {/* Stats + clear */}
      <section className="mt-auto">
        <div className="text-xs text-zinc-500 mb-2">
          {notes.length} nota{notes.length !== 1 ? 's' : ''} activa{notes.length !== 1 ? 's' : ''}
        </div>
        <button
          onClick={clearFretboard}
          disabled={notes.length === 0}
          className="w-full py-2 rounded text-sm font-semibold bg-red-900 hover:bg-red-700 text-red-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Limpiar mástil
        </button>
      </section>
    </aside>
  )
}
