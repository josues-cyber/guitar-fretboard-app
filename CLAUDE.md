# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Guitar Fretboard App** — web interactiva para guitarristas que permite visualizar, colocar, etiquetar y conectar notas sobre un mástil de guitarra. Dark mode por defecto.

## Stack

- **Vite** (bundler)
- **React 18+ con TypeScript** (strict mode)
- **Tailwind CSS** (estilos, dark theme)
- **Zustand** (estado global — preferido sobre Context por rendimiento)

## Commands

```bash
npm install
npm run dev       # dev server (Vite, localhost:5173)
npm run build     # producción (tsc + vite build)
npm run preview   # preview del build
```

## Arquitectura de carpetas

```
src/
├── components/   # Componentes atómicos: Fretboard, GuitarString, Fret, NoteMarker, ControlsPanel
├── hooks/        # Custom hooks: useFretboard (lógica del mástil)
├── store/        # Zustand store (notas activas + conexiones)
├── utils/        # Lógica puramente matemática y musical (cálculo de notas por traste/cuerda)
└── types.ts      # Interfaces globales de TypeScript
```

## Estado global (Zustand store)

El store maneja dos colecciones principales:

```ts
// Nota activa en el mástil
interface Note {
  id: string
  stringIndex: number   // 0-5 (6ª cuerda → 1ª cuerda)
  fretIndex: number     // 0-23
  interval: Interval    // 'R' | 'b2' | '2' | 'b3' | '3' | '4' | '#4' | '5' | 'b6' | '6' | 'b7' | '7'
  color: string
}

// Conexión entre notas (para dibujar líneas SVG)
interface Connection {
  fromNoteId: string
  toNoteId: string
}
```

Acciones mínimas requeridas: `addNote`, `removeNote`, `updateNoteProperty`, `clearFretboard`, `toggleConnection`.

## Reglas de implementación

- **Componentes pequeños y atómicos** — cada componente con una sola responsabilidad.
- **Tipado estricto** — sin `any`, interfaces en `types.ts`.
- **Capa SVG para conexiones** — `<svg>` con `position: absolute` y `pointer-events: none` superpuesta al mástil; dibuja `<line>` entre coordenadas relativas de notas activas.
- **Fretboard configurable** — número de cuerdas y trastes como props/variables, no hardcodeados. Estándar: 6 cuerdas, 22-24 trastes.
- **Afinación estándar inicial:** E2, A2, D3, G3, B3, E4 (6ª → 1ª).
- **Inlays visuales** en trastes: 3, 5, 7, 9, 12 (doble), 15, 17, 19, 21, 24.
- **Responsive:** scroll horizontal en móvil sin romper el layout (Tailwind `overflow-x-auto`).

## Regla obligatoria: Actualizar MEMORY.md

**Después de cada acción completada** (crear un archivo, implementar un componente, tomar una decisión de diseño, terminar una sesión), se debe actualizar `MEMORY.md`:

1. Marcar el ítem como completado en la lista de progreso (`- [x]`)
2. Agregar una fila a la tabla de **Decisiones Tomadas** si se tomó alguna
3. Agregar una entrada al **Log de Sesiones** con la fecha y resumen de lo hecho
4. Actualizar el **TL;DR** de "Contexto Rápido" si el estado del proyecto cambió

Esto garantiza que cualquier sesión futura arranque con contexto completo sin necesidad de releer el código.

---

## Orden de desarrollo (Fase 1)

1. `types.ts` — interfaces y tipos TypeScript
2. `store/` — Zustand store con acciones
3. Componentes del mástil (`Fretboard` → `GuitarString` → `Fret` → `NoteMarker`)
4. Capa SVG de conexiones
5. `ControlsPanel` — selector de intervalo, color picker, botón de limpiar
