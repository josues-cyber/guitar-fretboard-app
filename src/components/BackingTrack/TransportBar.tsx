import { useSequencerStore } from '../../store/sequencerStore'
import { CHROMATIC_NOTES } from '../../data/scales'

const TIME_SIGNATURES: [number, number][] = [[4, 4], [3, 4], [6, 8], [2, 4]]

interface Props {
  onPlay: () => void
  onPause: () => void
  onResume: () => void
  onStop: () => void
}

export function TransportBar({ onPlay, onPause, onResume, onStop }: Props) {
  const {
    bpm, timeSignature, key, playbackState, chordsTimeline, loop, instrumentStatus,
    setBpm, setTimeSignature, setKey, setLoop, clearTimeline,
  } = useSequencerStore()

  const isPlaying = playbackState === 'playing'
  const isPaused = playbackState === 'paused'
  const isStopped = playbackState === 'stopped'
  const canPlay = instrumentStatus === 'ready' && chordsTimeline.length > 0
  const samplerLoading = instrumentStatus === 'loading'

  function handlePlayPause() {
    if (isPlaying) { onPause(); return }
    if (isPaused) { onResume(); return }
    onPlay()
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Piano loading indicator — playback works with synth meanwhile */}
      {samplerLoading && (
        <div className="flex items-center gap-1.5 text-[11px] text-zinc-500">
          <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 animate-pulse" />
          mejorando sonido…
        </div>
      )}

      {/* Transport buttons */}
      <div className="flex items-center gap-1">
        {/* Play / Pause */}
        <button
          onClick={handlePlayPause}
          disabled={!canPlay && !isPlaying && !isPaused}
          title={isPlaying ? 'Pausa' : isPaused ? 'Continuar' : 'Reproducir'}
          className={`
            w-9 h-9 rounded-lg flex items-center justify-center transition-all
            disabled:opacity-30 disabled:cursor-not-allowed
            ${isPlaying ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'}
          `}
        >
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,3 19,12 5,21" />
            </svg>
          )}
        </button>

        {/* Stop */}
        <button
          onClick={onStop}
          disabled={isStopped}
          title="Detener"
          className="w-9 h-9 rounded-lg flex items-center justify-center bg-zinc-700 hover:bg-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <rect x="4" y="4" width="16" height="16" rx="2" />
          </svg>
        </button>

        {/* Loop */}
        <button
          onClick={() => setLoop(!loop)}
          title={loop ? 'Desactivar loop' : 'Activar loop'}
          className={`
            w-9 h-9 rounded-lg flex items-center justify-center transition-all
            ${loop ? 'bg-indigo-600 text-white ring-1 ring-indigo-400' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'}
          `}
        >
          {/* loop icon */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9" />
            <path d="M3 11V9a4 4 0 0 1 4-4h14" />
            <polyline points="7 23 3 19 7 15" />
            <path d="M21 13v2a4 4 0 0 1-4 4H3" />
          </svg>
        </button>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-zinc-700 hidden sm:block" />

      {/* BPM */}
      <div className="flex items-center gap-2">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest w-8">BPM</span>
        <input
          type="range"
          min={40}
          max={240}
          step={1}
          value={bpm}
          onChange={e => setBpm(Number(e.target.value))}
          className="w-24 accent-indigo-500"
        />
        <span className="text-sm font-mono font-bold text-white w-8 text-right">{bpm}</span>
        <div className="flex gap-0.5">
          <button onClick={() => setBpm(bpm - 5)} className="px-1 py-0.5 text-[11px] text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded transition-colors">−</button>
          <button onClick={() => setBpm(bpm + 5)} className="px-1 py-0.5 text-[11px] text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded transition-colors">+</button>
        </div>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-zinc-700 hidden sm:block" />

      {/* Time signature */}
      <div className="flex items-center gap-1.5">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest">Compás</span>
        <div className="flex gap-1">
          {TIME_SIGNATURES.map(ts => {
            const active = timeSignature[0] === ts[0] && timeSignature[1] === ts[1]
            return (
              <button
                key={`${ts[0]}/${ts[1]}`}
                onClick={() => setTimeSignature(ts)}
                className={`
                  px-2 py-1 rounded text-xs font-mono font-semibold transition-all
                  ${active ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white'}
                `}
              >
                {ts[0]}/{ts[1]}
              </button>
            )
          })}
        </div>
      </div>

      {/* Separator */}
      <div className="w-px h-6 bg-zinc-700 hidden sm:block" />

      {/* Key */}
      <div className="flex items-center gap-1.5">
        <span className="text-[11px] text-zinc-500 uppercase tracking-widest">Tonalidad</span>
        <select
          value={key}
          onChange={e => setKey(e.target.value)}
          className="bg-zinc-800 border border-zinc-700 text-white text-sm rounded px-2 py-1 focus:outline-none focus:border-indigo-500"
        >
          {CHROMATIC_NOTES.map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      {chordsTimeline.length > 0 && (
        <button
          onClick={clearTimeline}
          className="ml-auto text-[11px] text-zinc-600 hover:text-red-400 transition-colors"
        >
          Limpiar
        </button>
      )}
    </div>
  )
}
