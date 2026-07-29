# MEMORY.md — Guitar Fretboard App

Archivo de contexto persistente del proyecto. Se actualiza al final de cada acción o sesión de trabajo.

---

## Estado del Proyecto

**Fase actual:** Fase 1 + Backing Track — COMPLETADA  
**Status:** App funcional, build de producción limpio (427 kB JS, 22 kB CSS, 0 errores TS), lista para deploy en Netlify

---

## Decisiones Tomadas

| Decisión | Detalle | Sesión |
|---|---|---|
| Stack elegido | Vite + React + TypeScript + Tailwind CSS + Zustand + Tone.js | 2026-06-20 |
| Dark mode | Por defecto, diseño oscuro moderno (zinc-950 base) | 2026-06-20 |
| Estado global | Zustand (preferido sobre Context por rendimiento) | 2026-06-20 |
| Capa SVG | `<svg>` con `position: absolute` + `pointer-events: none` para conexiones | 2026-06-20 |
| Fretboard | 6 cuerdas, 22 trastes configurables via `DEFAULT_CONFIG` en types.ts | 2026-06-20 |
| ID de notas | Formato `s{stringIndex}-f{fretIndex}` — único por posición | 2026-06-20 |
| Color por intervalo | Colores predefinidos en `DEFAULT_INTERVAL_COLORS`, cambian el `activeColor` al seleccionar intervalo | 2026-06-20 |
| Inlays dobles | Trastes 12 y 24 — se muestran en strings 1 y 3 (índices) | 2026-06-20 |
| Proyecto creado manualmente | Se usó `create-vite` pero era interactivo; se crearon todos los archivos a mano | 2026-06-20 |
| Digitación explícita, no automática | En modo "Dedo" el usuario elige el dedo activo (0-4) en el panel y la nota nace con él; no se infiere del traste porque depende de la posición de la mano | 2026-07-28 |

---

## Progreso por Fase

### Fase 1 — Estructura base ✅
- [x] CLAUDE.md creado con arquitectura y reglas
- [x] MEMORY.md creado
- [x] Proyecto Vite inicializado (manualmente)
- [x] `src/types.ts` — interfaces TypeScript + constantes
- [x] `src/store/fretboardStore.ts` — Zustand store completo
- [x] `src/utils/musicUtils.ts` — cálculo de nombres de notas por traste
- [x] `src/hooks/useFretboard.ts` — lógica de clicks + modo conexión
- [x] `src/components/NoteMarker.tsx` — círculo con intervalo centrado
- [x] `src/components/Fret.tsx` — celda del mástil con hover, inlays, nut
- [x] `src/components/GuitarString.tsx` — fila de trastes para una cuerda
- [x] `src/components/ConnectionLayer.tsx` — capa SVG de líneas entre notas
- [x] `src/components/Fretboard.tsx` — mástil completo con etiquetas de cuerda y número de traste
- [x] `src/components/ControlsPanel.tsx` — selector de intervalo, color, modo conexión, limpiar
- [x] `src/App.tsx` + `src/main.tsx` + `src/index.css` — entry points
- [x] Build de producción exitoso (153 kB JS, 12 kB CSS)

### Feature: Detección y conexión automática de tríadas ✅
- [x] `src/utils/triadUtils.ts` — 4 grupos de cuerdas adyacentes. Filtro tocabilidad: span ≤ 4 trastes, sin cuerdas al aire. `getVoicingsForAllTonics()`: itera TODAS las tónicas (izq→der), por cada una busca el voicing más cercano (≤5 trastes) por grupo, sin reusar notas entre voicings
- [x] `src/store/fretboardStore.ts` — `applyTriadConnections(voicings: string[][])`: crea conexiones dentro de cada voicing independientemente, ordenadas por pitch
- [x] `src/components/TriadPanel.tsx` — chips verdes solo si hay voicing válido (una nota por cuerda distinta); hover muestra cantidad de voicings disponibles
- [x] `src/components/ControlsPanel.tsx` — sección "Tríadas" con `TriadPanel` integrado

### Feature: Colores por intervalo al aplicar escala ✅
- [x] `types.ts` — `SCALE_INTERVAL_COLORS`: naturales (R,2,3,4,5,6,7) = rojo; alteraciones con color propio: b2=naranja, b3=amarillo, #4=verde, b6=azul, b7=violeta
- [x] `fretboardStore.ts` — `applyScale` usa `SCALE_INTERVAL_COLORS[interval]` en lugar de `activeColor`

### Feature: Menú de escalas ✅
- [x] `src/data/scales.ts` — 30+ escalas en 6 categorías (Pentatónicas, Mayor/Menor, Modos, Simétricas, Jazz, Exóticas)
- [x] `src/store/fretboardStore.ts` — acción `applyScale(rootNote, semitones)`: calcula todos los trastes que pertenecen a la escala y los coloca con intervalo correcto y `activeColor`
- [x] `src/utils/musicUtils.ts` — `SEMITONE_TO_INTERVAL` exportado para reutilización
- [x] `src/components/ScalesModal.tsx` — modal con selector de raíz (12 notas) + lista de escalas por categoría
- [x] `src/App.tsx` — botón "Escalas" en el header, abre/cierra modal

### Feature: Color único por defecto + picker antes de colocar ✅
- [x] `fretboardStore.ts` — color por defecto = `#ef4444` (rojo); seleccionar intervalo ya NO cambia el color; auto-modo usa `activeColor` del usuario
- [x] `ControlsPanel.tsx` — color picker subido arriba como control principal, con preview grande + paleta + input nativo; botones de intervalo sin color de fondo (neutros)

### Feature: Líneas de conexión sólidas y debajo de las notas ✅
- [x] `ConnectionLayer.tsx` — removido `strokeDasharray` (línea continua); z-index bajado a 15 (notas en z-20, líneas en z-15 → líneas detrás de las notas)

### Feature: Mástil volteado (E2 abajo) ✅
- [x] `Fretboard.tsx` — render de cuerdas invertido: `stringIndex = stringCount - 1 - i` (E4 arriba, E2 abajo)
- [x] `ConnectionLayer.tsx` — Y visual calculada con `(stringCount - 1 - stringIndex) * STRING_HEIGHT` para que las líneas SVG coincidan con la posición visual

### Feature: Auto-intervalo desde tónica ✅
- [x] `musicUtils.ts` — `getMidiNote()` + `getIntervalFromSemitones()` con tabla de semitonos → Interval
- [x] `fretboardStore.ts` — `addNote` detecta si hay una tónica (R) en el board; si existe, calcula el intervalo y color automáticamente
- [x] `ControlsPanel.tsx` — badge verde animado + label "(auto)" cuando hay tónica en el mástil

### Feature: Backing Track Builder & Audio Player ✅
- [x] `src/types.ts` — tipos: `ChordQuality` (14 tipos), `ChordEvent`, `PlaybackState`, `PlaybackPosition`
- [x] `src/store/sequencerStore.ts` — Zustand store independiente (bpm, timeSignature, key, chordsTimeline, playbackState, currentPosition, totalMeasures, loop, instrumentStatus)
- [x] `src/utils/chordUtils.ts` — `chordToNotes()`, `chordLabel()`, `CHORD_QUALITIES` con 14 tipos, `CHORD_INTERVALS`
- [x] `src/hooks/useAudioEngine.ts` — dual instrument: PolySynth inmediato + Salamander Grand Piano en background; MasterGain kill switch para stop instantáneo; loop con 1 compás de silencio entre repeticiones
- [x] `src/components/BackingTrack/ChordPicker.tsx` — bottom-sheet modal: 12 raíces + 14 calidades
- [x] `src/components/BackingTrack/SequencerGrid.tsx` — grid scrollable: compases × beats, celda activa en amarillo
- [x] `src/components/BackingTrack/TransportBar.tsx` — play/pause/stop + loop, BPM slider (40-240), compás, tonalidad
- [x] `src/components/BackingTrack/BackingTrackPanel.tsx` — sticky bottom panel, colapsable
- [x] `src/App.tsx` — BackingTrackPanel integrado bajo el contenido principal

### Deploy: Netlify ✅
- [x] `netlify.toml` — build: `npm run build`, publish: `dist`, redirect SPA `/* → /index.html`
- [x] `.gitignore` — node_modules, dist, .env
- [x] Fix TS error en `useAudioEngine.ts`: `'triangle' as const` en lugar de `as Tone.ToneOscillatorType`
- [x] Build de producción verificado: 0 errores TS, 415 kB JS gzip 117 kB, 21 kB CSS

### Feature: Librería de acordes con digitaciones ✅
- [x] `src/types.ts` — `finger?: number` en `Note` (0=cuerda al aire, 1-4=dedos); `LabelMode = 'interval' | 'finger'`
- [x] `src/data/chordVoicings.ts` — 19 digitaciones reales: E/Em/E7/Em7, A/Am/A7/Am7, D/Dm/D7/Dm7, G/G7, C/Cmaj7, F (cejilla), B7/Bm (cejilla)
- [x] `src/store/fretboardStore.ts` — `labelMode`, `setLabelMode`, `applyChordVoicing(voicing)` con colores por intervalo
- [x] `src/components/NoteMarker.tsx` — muestra intervalo o número de dedo según `labelMode`; cuerdas al aire (finger=0) muestran vacío en modo dedo
- [x] `src/components/ChordsModal.tsx` — modal con selector de tónica, diagrama mini de cada acorde (puntos con número de dedo), aplicar al mástil
- [x] `src/App.tsx` — botón "Acordes" (amber) en el header junto a "Escalas"
- [x] `src/components/ControlsPanel.tsx` — toggle Intervalo / Dedo siempre visible

### Feature: Digitación manual al colocar notas ✅
- [x] `src/store/fretboardStore.ts` — `activeFinger` (default 1) + `setActiveFinger` + `updateNoteFinger(id, finger)`
- [x] `src/store/fretboardStore.ts` — `addNote` asigna `finger` solo en modo dedo: traste 0 → 0 (al aire), resto → `activeFinger`. En modo intervalo la nota queda sin digitación
- [x] `src/components/ControlsPanel.tsx` — selector de dedo 0-4 (al aire, índice, medio, anular, meñique) visible solo cuando `labelMode === 'finger'`
- [x] `src/components/NoteMarker.tsx` — `finger === 0` ahora muestra "0" en vez de vacío

### Fase 2 — Posibles mejoras
- [ ] Persistencia en `localStorage` (¿se quiere?)
- [ ] Afinaciones alternativas (Drop D, Open G, etc.)
- [ ] Exportar mástil como PNG/SVG
- [ ] Mostrar nombre real de la nota (usa `musicUtils.getNoteNameAtFret`)
- [ ] Presets de escalas (pentatónica, mayor, menor, etc.)
- [ ] Múltiples mástiles / vistas
- [ ] Loop en el backing track
- [ ] Instrumentos alternativos (piano, bajo, guitarra acústica vía samples)
- [ ] Más digitaciones: acordes con cejilla en todas las posiciones (E-shape, A-shape transpuestos)

---

## Arquitectura de archivos

```
src/
├── types.ts              # Interval, Note, Connection, FretboardConfig + ChordQuality, ChordEvent, PlaybackState
├── store/
│   ├── fretboardStore.ts # Zustand — notes[], connections[], activeInterval, activeColor, connectionMode
│   └── sequencerStore.ts # Zustand — bpm, timeSignature, key, chordsTimeline, playbackState
├── hooks/
│   ├── useFretboard.ts   # Clicks, modo conexión, pendingConnectionFrom
│   └── useAudioEngine.ts # Tone.PolySynth, Tone.Transport, play/pause/resume/stop
├── utils/
│   ├── musicUtils.ts     # getMidiNote, getIntervalFromSemitones, SEMITONE_TO_INTERVAL
│   ├── triadUtils.ts     # detectTriads, getVoicingsForAllTonics, STRING_GROUPS
│   └── chordUtils.ts     # chordToNotes, chordLabel, CHORD_QUALITIES, CHORD_INTERVALS
└── components/
    ├── Fretboard.tsx
    ├── GuitarString.tsx
    ├── Fret.tsx
    ├── NoteMarker.tsx
    ├── ConnectionLayer.tsx
    ├── ControlsPanel.tsx
    ├── TriadPanel.tsx
    ├── ScalesModal.tsx
    └── BackingTrack/
        ├── BackingTrackPanel.tsx  # sticky bottom, colapsable
        ├── TransportBar.tsx       # play/pause/stop + BPM + compás + tonalidad
        ├── SequencerGrid.tsx      # grid scrollable de compases y beats
        └── ChordPicker.tsx        # bottom-sheet modal para asignar acordes
```

---

## Log de Sesiones

### Sesión 1 — 2026-06-20
- Se leyó el `prompt.md` con los requerimientos iniciales
- Se configuró `CLAUDE.md` con stack, arquitectura, estado y orden de desarrollo
- Se creó este archivo `MEMORY.md`

### Sesión 2 — 2026-06-20
- Se construyó toda la Fase 1 completa
- Build de producción exitoso: `npm run build` → 153 kB JS, 12 kB CSS, 0 errores TypeScript

### Sesión 3 — 2026-06-20
- Módulo Backing Track implementado completo: estado Zustand, motor Tone.js, 4 componentes UI
- 14 tipos de acorde (M, m, °, +, sus2, sus4, Δ7, m7, 7, ø7, add9, 7sus4, °7, +7)
- Panel sticky bottom colapsable, grid de compases × beats, ChordPicker bottom-sheet
- Salamander Grand Piano como instrumento secundario (carga en background, upgrade silencioso desde PolySynth)
- Loop activo: 1 compás de silencio antes de repetir; Stop corta todo el audio pre-schedulado via MasterGain kill switch
- `netlify.toml` + `.gitignore` creados; build de producción limpio (0 errores TS)

### Sesión 4 — 2026-07-28
- Modo "Dedo": al colocar una nota en el mástil ahora se muestra el número de dedo
- Nuevo selector 0-4 en `ControlsPanel` (solo visible en modo dedo) con nombres (al aire / índice / medio / anular / meñique)
- `addNote` asigna la digitación al crear la nota; traste 0 se marca automáticamente como 0
- `updateNoteFinger` añadido al store para edición futura de digitaciones
- Type-check limpio (`tsc --noEmit`, 0 errores)

---

## Pendientes / Preguntas Abiertas

- ¿La app debe guardar el estado del mástil en `localStorage` entre sesiones?
- ¿Se requiere exportar el mástil como imagen (PNG/SVG)?
- ¿Loop continuo en el backing track?
- ¿Afinaciones alternativas (Drop D, Open G, etc.)?

---

## Contexto Rápido para Nueva Sesión

> **TL;DR:** App guitarrista — **Fase 1 + Features + Deploy listos**. Stack: Vite 5 + React 18/TS + Tailwind + Zustand + Tone.js. Mástil interactivo con notas/intervalos/colores, menú de 34 escalas, detección de tríadas, Backing Track Builder (Salamander Grand Piano), y **librería de 19 acordes** con diagrama mini + toggle Intervalo/Dedo en cada nota. En modo Dedo hay un selector 0-4 y las notas colocadas a mano muestran su digitación. Build limpio 427 kB JS, 0 errores TS.
