import { useEffect, useRef, useState } from 'react'
import type { Connection, Note } from '../types'

interface Props {
  connections: Connection[]
  notes: Note[]
  containerRef: React.RefObject<HTMLDivElement | null>
  stringCount: number
}

interface Point { x: number; y: number }

const FRET_WIDTHS = { nut: 28, normal: 52 }
const STRING_HEIGHT = 40

// stringIndex 0 = low E = visual bottom row; invert Y to match flipped render order
function getNoteCenter(stringIndex: number, fretIndex: number, stringCount: number): Point {
  const x = fretIndex === 0
    ? FRET_WIDTHS.nut / 2
    : FRET_WIDTHS.nut + (fretIndex - 1) * FRET_WIDTHS.normal + FRET_WIDTHS.normal / 2
  const visualRow = stringCount - 1 - stringIndex
  const y = visualRow * STRING_HEIGHT + STRING_HEIGHT / 2
  return { x, y }
}

export function ConnectionLayer({ connections, notes, stringCount }: Props) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [dims, setDims] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const updateSize = () => {
      if (svgRef.current?.parentElement) {
        const { scrollWidth, clientHeight } = svgRef.current.parentElement
        setDims({ w: scrollWidth, h: clientHeight })
      }
    }
    updateSize()
    window.addEventListener('resize', updateSize)
    return () => window.removeEventListener('resize', updateSize)
  }, [])

  if (!connections.length) return null

  return (
    <svg
      ref={svgRef}
      className="absolute top-0 left-0 pointer-events-none"
      width={dims.w}
      height={dims.h}
      style={{ minWidth: '100%', minHeight: '100%', zIndex: 15 }}
    >
      {connections.map(conn => {
        const fromNote = notes.find(n => n.id === conn.fromNoteId)
        const toNote = notes.find(n => n.id === conn.toNoteId)
        if (!fromNote || !toNote) return null

        const from = getNoteCenter(fromNote.stringIndex, fromNote.fretIndex, stringCount)
        const to = getNoteCenter(toNote.stringIndex, toNote.fretIndex, stringCount)

        return (
          <line
            key={conn.id}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="rgba(239,68,68,0.8)"
            strokeWidth={2}
          />
        )
      })}
    </svg>
  )
}
