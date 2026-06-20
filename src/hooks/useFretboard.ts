import { useRef, useState, useCallback } from 'react'
import { useFretboardStore } from '../store/fretboardStore'

export function useFretboard() {
  const fretboardRef = useRef<HTMLDivElement>(null)
  const [pendingConnectionFrom, setPendingConnectionFrom] = useState<string | null>(null)

  const { notes, connections, connectionMode, toggleNote, toggleConnection } = useFretboardStore()

  const handleFretClick = useCallback(
    (stringIndex: number, fretIndex: number) => {
      const noteId = `s${stringIndex}-f${fretIndex}`
      const existingNote = notes.find(n => n.id === noteId)

      if (connectionMode) {
        if (!existingNote) return
        if (!pendingConnectionFrom) {
          setPendingConnectionFrom(noteId)
        } else {
          toggleConnection(pendingConnectionFrom, noteId)
          setPendingConnectionFrom(null)
        }
      } else {
        toggleNote(stringIndex, fretIndex)
      }
    },
    [notes, connectionMode, pendingConnectionFrom, toggleNote, toggleConnection]
  )

  const cancelConnection = useCallback(() => {
    setPendingConnectionFrom(null)
  }, [])

  return {
    fretboardRef,
    notes,
    connections,
    connectionMode,
    pendingConnectionFrom,
    handleFretClick,
    cancelConnection,
  }
}
