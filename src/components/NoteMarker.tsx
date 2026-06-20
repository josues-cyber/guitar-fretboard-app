import type { Note } from '../types'
import { INTERVAL_LABELS } from '../types'

interface Props {
  note: Note
  isPendingConnection: boolean
}

export function NoteMarker({ note, isPendingConnection }: Props) {
  return (
    <div
      className={`
        absolute inset-0 flex items-center justify-center pointer-events-none z-20
      `}
    >
      <div
        className={`
          w-7 h-7 rounded-full flex items-center justify-center
          text-[10px] font-bold text-white select-none
          transition-transform duration-100
          ${isPendingConnection ? 'ring-2 ring-white ring-offset-1 ring-offset-transparent scale-110' : ''}
        `}
        style={{ backgroundColor: note.color }}
      >
        {INTERVAL_LABELS[note.interval]}
      </div>
    </div>
  )
}
