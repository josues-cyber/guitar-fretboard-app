import { useState } from 'react'
import { Fretboard } from './components/Fretboard'
import { ControlsPanel } from './components/ControlsPanel'
import { ScalesModal } from './components/ScalesModal'
import { ChordsModal } from './components/ChordsModal'
import { BackingTrackPanel } from './components/BackingTrack/BackingTrackPanel'

export default function App() {
  const [showScales, setShowScales] = useState(false)
  const [showChords, setShowChords] = useState(false)

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <header className="border-b border-zinc-800 px-6 py-3 flex items-center gap-3">
        <span className="text-xl">🎸</span>
        <h1 className="text-lg font-bold tracking-tight">Guitar Fretboard</h1>
        <span className="text-xs text-zinc-500 ml-1">visualizador interactivo</span>

        <div className="ml-auto flex gap-2">
          <button
            onClick={() => setShowChords(true)}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
              <line x1="12" y1="11" x2="12" y2="17" />
              <line x1="9" y1="14" x2="15" y2="14" />
            </svg>
            Acordes
          </button>
          <button
            onClick={() => setShowScales(true)}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
            </svg>
            Escalas
          </button>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row gap-6 p-6 flex-1 min-h-0">
        <div className="flex-1 min-w-0">
          <Fretboard />
        </div>
        <ControlsPanel />
      </main>

      {showScales && <ScalesModal onClose={() => setShowScales(false)} />}
      {showChords && <ChordsModal onClose={() => setShowChords(false)} />}
      <BackingTrackPanel />
    </div>
  )
}
