import type { Note } from '../types'
import { Fret } from './Fret'

interface Props {
  stringIndex: number
  fretCount: number
  notes: Note[]
  pendingConnectionFrom: string | null
  onFretClick: (stringIndex: number, fretIndex: number) => void
  isFirst: boolean
  isLast: boolean
}

export function GuitarString({
  stringIndex,
  fretCount,
  notes,
  pendingConnectionFrom,
  onFretClick,
  isFirst,
  isLast,
}: Props) {
  return (
    <div className="flex flex-row">
      {Array.from({ length: fretCount + 1 }, (_, fretIndex) => {
        const noteId = `s${stringIndex}-f${fretIndex}`
        const note = notes.find(n => n.id === noteId)
        return (
          <Fret
            key={fretIndex}
            stringIndex={stringIndex}
            fretIndex={fretIndex}
            note={note}
            isPendingConnection={pendingConnectionFrom === noteId}
            onClick={onFretClick}
            isFirstString={isFirst}
            isLastString={isLast}
          />
        )
      })}
    </div>
  )
}
