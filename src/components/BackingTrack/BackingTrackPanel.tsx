import { useState } from 'react'
import { useAudioEngine } from '../../hooks/useAudioEngine'
import { useSequencerStore } from '../../store/sequencerStore'
import { TransportBar } from './TransportBar'
import { SequencerGrid } from './SequencerGrid'

export function BackingTrackPanel() {
  const [expanded, setExpanded] = useState(false)
  const playbackState = useSequencerStore(s => s.playbackState)
  const chordsTimeline = useSequencerStore(s => s.chordsTimeline)
  const instrumentStatus = useSequencerStore(s => s.instrumentStatus)
  const loop = useSequencerStore(s => s.loop)

  const { play, pause, resume, stop } = useAudioEngine()

  const isPlaying = playbackState === 'playing'
  const isPaused = playbackState === 'paused'

  return (
    <div className="sticky bottom-0 z-40 bg-zinc-950 border-t border-zinc-800 shadow-2xl shadow-black/50">
      {/* Panel header — always visible */}
      <div className="flex items-center gap-3 px-4 py-2">
        {/* Status dot */}
        <span className={`w-2 h-2 rounded-full shrink-0 ${isPlaying ? 'bg-emerald-400 animate-pulse' : isPaused ? 'bg-amber-400' : 'bg-zinc-600'}`} />

        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
          </svg>
          Backing Track
          {instrumentStatus === 'loading' && (
            <span className="text-[10px] text-zinc-600 font-normal">mejorando sonido…</span>
          )}
          {chordsTimeline.length > 0 && instrumentStatus === 'ready' && (
            <span className="text-[11px] text-zinc-500 font-normal">{chordsTimeline.length} acorde{chordsTimeline.length !== 1 ? 's' : ''}</span>
          )}
          {loop && instrumentStatus === 'ready' && (
            <span className="text-[10px] text-indigo-400 font-normal border border-indigo-700 rounded px-1 py-px">LOOP</span>
          )}
        </button>

        {/* Compact transport when collapsed */}
        {!expanded && (
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={() => {
                if (isPlaying) pause()
                else if (isPaused) resume()
                else play()
              }}
              disabled={chordsTimeline.length === 0}
              className="w-7 h-7 rounded flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30 transition-colors"
            >
              {isPlaying ? (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              )}
            </button>
            {!isPlaying && !isPaused ? null : (
              <button
                onClick={stop}
                className="w-7 h-7 rounded flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                </svg>
              </button>
            )}
          </div>
        )}

        <button
          onClick={() => setExpanded(v => !v)}
          className="ml-auto p-1 text-zinc-500 hover:text-white transition-colors"
          title={expanded ? 'Colapsar' : 'Expandir'}
        >
          <svg
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>

      {/* Expanded panel content */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-zinc-800/50">
          <div className="pt-3">
            <TransportBar onPlay={play} onPause={pause} onResume={resume} onStop={stop} />
          </div>
          <SequencerGrid />
        </div>
      )}
    </div>
  )
}
