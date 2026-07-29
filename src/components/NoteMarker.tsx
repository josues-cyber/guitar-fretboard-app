import type { Note } from '../types'
import { INTERVAL_LABELS } from '../types'
import { useFretboardStore } from '../store/fretboardStore'

interface Props {
  note: Note
  isPendingConnection: boolean
}

export function NoteMarker({ note, isPendingConnection }: Props) {
  const labelMode = useFretboardStore(s => s.labelMode)

  let label: string
  if (labelMode === 'finger') {
    label = note.finger === undefined
      ? INTERVAL_LABELS[note.interval]
      : String(note.finger)
  } else {
    label = INTERVAL_LABELS[note.interval]
  }

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      <div
        className={`
          w-7 h-7 rounded-full flex items-center justify-center
          text-[10px] font-bold text-white select-none
          transition-transform duration-100
          ${isPendingConnection ? 'ring-2 ring-white ring-offset-1 ring-offset-transparent scale-110' : ''}
        `}
        style={{ backgroundColor: note.color }}
      >
        {label}
      </div>
    </div>
  )
}
