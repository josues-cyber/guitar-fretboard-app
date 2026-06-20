import type { Note } from '../types'
import { INLAY_FRETS, DOUBLE_INLAY_FRETS } from '../types'
import { NoteMarker } from './NoteMarker'

interface Props {
  stringIndex: number
  fretIndex: number
  note: Note | undefined
  isPendingConnection: boolean
  onClick: (stringIndex: number, fretIndex: number) => void
  isFirstString: boolean
  isLastString: boolean
}

export function Fret({
  stringIndex,
  fretIndex,
  note,
  isPendingConnection,
  onClick,
  isFirstString,
  isLastString,
}: Props) {
  const isNut = fretIndex === 0
  const showInlay = INLAY_FRETS.has(fretIndex) && stringIndex === 2
  const showDoubleInlay = DOUBLE_INLAY_FRETS.has(fretIndex)
  const isDoubleInlayTop = showDoubleInlay && stringIndex === 1
  const isDoubleInlayBot = showDoubleInlay && stringIndex === 3

  return (
    <div
      className="relative flex items-center justify-center cursor-pointer group"
      style={{ width: isNut ? 28 : 52, minWidth: isNut ? 28 : 52, height: 40 }}
      onClick={() => onClick(stringIndex, fretIndex)}
    >
      {/* String line */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: '50%',
          height: stringIndex === 0 ? 3 : stringIndex === 1 ? 2.5 : stringIndex === 2 ? 2 : stringIndex === 3 ? 1.5 : stringIndex === 4 ? 1 : 1,
          backgroundColor: '#b0b0b0',
          transform: 'translateY(-50%)',
        }}
      />

      {/* Fret wire (right border) */}
      {!isNut && (
        <div
          className={`absolute right-0 top-0 bottom-0 ${isFirstString ? 'rounded-t' : ''} ${isLastString ? 'rounded-b' : ''}`}
          style={{ width: 2, backgroundColor: '#888' }}
        />
      )}

      {/* Nut */}
      {isNut && (
        <div className="absolute right-0 top-0 bottom-0" style={{ width: 5, backgroundColor: '#d4c5a0', borderRadius: 2 }} />
      )}

      {/* Inlay dot */}
      {(showInlay && !showDoubleInlay) && (
        <div className="absolute w-3 h-3 rounded-full bg-zinc-500 opacity-60 z-10 pointer-events-none" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      )}
      {isDoubleInlayTop && (
        <div className="absolute w-3 h-3 rounded-full bg-zinc-500 opacity-60 z-10 pointer-events-none" style={{ top: '30%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      )}
      {isDoubleInlayBot && (
        <div className="absolute w-3 h-3 rounded-full bg-zinc-500 opacity-60 z-10 pointer-events-none" style={{ top: '70%', left: '50%', transform: 'translate(-50%, -50%)' }} />
      )}

      {/* Hover highlight */}
      {!note && (
        <div className="absolute inset-1 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity z-10 pointer-events-none" />
      )}

      {/* Note marker */}
      {note && <NoteMarker note={note} isPendingConnection={isPendingConnection} />}
    </div>
  )
}
