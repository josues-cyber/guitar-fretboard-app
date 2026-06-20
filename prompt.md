# Prompt de Inicialización de Proyecto: Guitar Fretboard App

Actúa como un Senior Frontend Developer y Software Architect experto en React. Tu tarea es inicializar, estructurar y desarrollar la primera fase de una aplicación web interactiva para guitarristas utilizando **Vite, React (con TypeScript) y Tailwind CSS**.

La aplicación debe tener un código altamente estructurado, escalable y siguiendo rigurosamente las mejores prácticas (separación de responsabilidades, componentes pequeños y atómicos, hooks personalizados, tipado estricto y un manejo de estado limpio).

---

## 🎯 Objetivo Principal (Fase 1)

Crear una interfaz interactiva del mástil (fretboard) de la guitarra donde el usuario pueda visualizar, colocar, etiquetar y personalizar notas para formar escalas, acordes o patrones visuales.

---

## 🛠️ Requerimientos Funcionales y Técnicos

### 1. Mástil Interactivo (Fretboard)

- Renderizar un mástil de guitarra estándar de **6 cuerdas y 22 o 24 trastes** (hazlo configurable mediante variables/props).
- Incluir la afinación estándar inicial en las cuerdas: E (6ta), A (5ta), D (4ta), G (3ra), B (2da), e (1ra).
- Mostrar de forma visual los marcadores de trastes (inlays) tradicionales en los trastes 3, 5, 7, 9, 12 (doble), 15, 17, 19, 21 y 24.
- El mástil debe ser visualmente preciso y responsivo (permitir scroll horizontal con Tailwind en pantallas móviles para no romper la interfaz).

### 2. Colocación y Edición de Notas (Note Markers)

- Al hacer clic en cualquier intersección de una cuerda con un traste, se debe poder alternar (agregar/eliminar) una nota en esa posición.
- Antes o después de colocar la nota, el usuario debe poder asignarle un **"rol" o "intervalo" armónico** a través de un panel de control. Los intervalos mínimos a soportar son:
  - Tónica (R / 1)
  - 2da (b2, 2)
  - 3ra (b3, 3)
  - 4ta (4, #4/b5)
  - 5ta (5)
  - 6ta (b6, 6)
  - 7ma (b7, 7)
- El intervalo seleccionado debe renderizarse como texto centrado dentro del círculo de la nota.

### 3. Personalización Visual (Color Picker)

- Implementar un selector de color (paleta predefinida con Tailwind o selector nativo) para las notas.
- Esto debe permitir al usuario, por ejemplo, pintar todas las Tónicas de rojo, las 5tas de azul y las 3ras de verde para facilitar la visualización de la teoría musical.

### 4. Conexión de Patrones (Líneas / Paths)

- **Requerimiento Clave:** El usuario debe poder conectar las notas activas mediante líneas secuenciales para visualizar patrones de digitación (como el camino de una escala pentatónica o un arpegio).
- **Enfoque sugerido:** Implementa una capa `<svg>` superpuesta con `position: absolute` y `pointer-events: none` que use los datos de las coordenadas relativas de las notas activas para dibujar elementos `<line>` o `<path>` entre ellas de forma dinámica.

---

## 📐 Arquitectura del Código y Buenas Prácticas

Quiero que estructures el proyecto de la siguiente manera:

- `src/components/`: Componentes atómicos e independientes (`Fretboard`, `GuitarString`, `Fret`, `NoteMarker`, `ControlsPanel`).
- `src/hooks/`: Custom hooks para aislar la lógica del mástil (ej. `useFretboard`).
- `src/store/` o `src/context/`: Estado global utilizando **Zustand** (preferido por rendimiento) o **React Context**. El estado debe guardar de forma limpia:
  - Un array u objeto de notas activas con su firma única: `{ id, stringIndex, fretIndex, interval, color }`.
  - Un array de conexiones: `{ fromNoteId, toNoteId }` o un orden secuencial para trazar las líneas del SVG.
- `src/utils/`: Lógica puramente matemática y musical (cálculo de nombres de notas reales según traste/cuerda si se requiere en el futuro).

---

## 🚀 Instrucciones de Ejecución Paso a Paso para Claude

Por favor, no generes todo el código en un solo bloque monolítico. Procede de la siguiente manera, explicando brevemente tus decisiones de diseño en cada paso:

1. **Configuración Inicial:** Muestra las interfaces y tipos de TypeScript (`types.ts`) que definirán el estado de la app (estructuras para Note, Fret, String, Connection).
2. **Estado Global:** Crea el store (Zustand o Context) con las acciones necesarias (`addNote`, `removeNote`, `updateNoteProperty`, `clearFretboard`, `toggleConnection`).
3. **Componentes del Mástil:** Desarrolla los componentes visuales estructurados con Tailwind CSS asegurando una estética moderna, limpia y "oscura" (dark mode por defecto).
4. **Capa de Conexiones SVG:** Implementa la lógica para calcular las posiciones en píxeles u porcentajes de las notas y dibuja las líneas conectoras de manera responsiva.
5. **Panel de Control:** Desarrolla la interfaz de usuario para que el usuario elija colores, intervalos y limpie el mástil.

Comienza presentándome la estructura de carpetas sugerida y el primer paso con los Tipos de TypeScript.
