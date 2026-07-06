# LiveArt — Image Editor

A browser-based **non-destructive image editor**. Upload an image, crop it, adjust
brightness/contrast/saturation with a real-time preview, apply filter presets, and export the result — the original
image is never modified.

## Tech stack

- **Vue 3** (Composition API, `<script setup>`)
- **Vuetify 3** — UI components, custom light/dark themes
- **Pinia** — state management
- **TypeScript** — strict typing throughout
- **vue-i18n** — all UI strings externalized
- **cropperjs v1** — crop selection UI
- **Vite** — build tooling

## Getting started

```bash
npm i && npm run dev
```

Other commands:

```bash
npm run build       # production build
npm run lint        # ESLint
npm run type-check  # vue-tsc
```

## Features

- Image upload (PNG / JPEG / WebP)
- Crop with dialog-based tool (cropperjs)
- Brightness / contrast / saturation sliders with instant live preview
- Filter presets: greyscale, sepia (★ bonus)
- Hold-to-view-original comparison
- Reset — one click back to the untouched original
- Export edited image as lossless PNG
- Export operations as replayable JSON (★ bonus)
- Light/dark theme toggle, keyboard-accessible controls, i18n-ready

## Key decisions & trade-offs

### Edit model (the core decision)

**Edits are data, not pixels.** The uploaded original is kept immutable; the editor state is just:

- `crop` — rectangle in **original image coordinates**
- `adjustments` — brightness/contrast/saturation in percent (100 = neutral)
- `filter` — preset name or none

Everything else is derived from it through a fixed pipeline:

```
original → [crop] → [adjust] → [filter] → result
```

- A fixed operation order (instead of an arbitrary Photoshop-like op stack) gives a deterministic result, trivial
  reset (= clear operations) and much simpler state. *Trade-off:* less flexible — adequate for this scope.
- Re-crop **replaces** the crop rect rather than stacking, so coordinates always stay in original-image space.
- `Reset` simply clears the operations — the original was never touched, so nothing needs restoring.

### Rendering strategy: two renderers, one source of truth

- **Live preview:** CSS `filter` on the preview `<img>` — GPU-accelerated, zero canvas work per slider tick, so no
  debounce is needed. The cropped preview base is re-rendered on canvas only when the crop rect changes (a rare event).
- **Export:** offscreen canvas — `drawImage` with crop parameters + `ctx.filter`.
- Both consume the **same filter string** built by a single shared function, and CSS/canvas filters follow the same
  spec — so *preview matches export by construction, not by convention*.
- *Trade-off:* limited to CSS filter primitives (enough for the required adjustments and bonus filters); a per-pixel
  stage could be added later for custom filters.

### State management

- One Pinia store: the editing session is a single cohesive aggregate (source + operations + derived preview/export).
  Mechanical concerns are extracted into a `useObjectUrl` composable (blob-URL lifecycle — a new source always revokes
  the previous URL, so leaks are impossible by construction) and pure utility modules (`renderPipeline`, `filterString`,
  `editDocument`, `download`).
- Types are layered: `types/operations.ts` (serializable domain model), `types/editor.ts` (store state), `types/ui.ts` (
  UI configs).

### Other notable decisions

- **cropperjs v1 (not v2):** v1's `getData(true)` returns the crop rect directly in original-image coordinates — a 1:1
  match for the operation model; v2 (Web Components rewrite) would require manual coordinate mapping. *Trade-off:* v1 is
  in maintenance mode.
- **PNG export:** lossless — pixel fidelity over file size, fitting a print-oriented editor.
- **Error handling:** the store exposes errors as i18n *keys* (stays presentation-agnostic); the UI renders them in a
  snackbar. Broken files roll the state back cleanly.
- **Scaffold:** bootstrapped with `create-vuetify` — the required stack comes pre-wired and runs with
  `npm i && npm run dev` out of the box.

## ★ Bonus — attempted (both)

### 1. Filters (greyscale, sepia)

Modeled as a `FilterOperation` in the same operation union. Presets are defined once (`FILTER_PRESETS as const`) and the
union type is derived from that array — one source of truth for both the runtime select list and the type. Filter ops
flow through the same filter-string path as adjustments, so no new rendering code was needed.

### 2. Operations JSON export

Exports an `EditDocument` alongside the image:

```json
{
  "version": 1,
  "source": {
    "name": "photo.jpg",
    "width": 4000,
    "height": 3000
  },
  "operations": [
    {
      "type": "crop",
      "x": 120,
      "y": 80,
      "width": 2000,
      "height": 1500
    },
    {
      "type": "adjust",
      "brightness": 120,
      "contrast": 90,
      "saturation": 110
    },
    {
      "type": "filter",
      "name": "sepia"
    }
  ]
}
```

**How the operations are modeled:** a discriminated union (`CropOperation | AdjustOperation | FilterOperation`) — the
`type` field enables exhaustive narrowing without casts. The document contains only non-default operations, in pipeline
order. `version` allows schema evolution; `source` identifies the image the recipe was created for (crop coordinates are
bound to its dimensions).

## Project structure

```
src/
├── components/      # thin UI components (uploader, preview, sliders, crop dialog, export)
├── composables/     # useObjectUrl — blob URL lifecycle
├── stores/          # editor.ts — single source of truth
├── types/           # operations (domain) / editor (state) / ui (configs)
├── utils/           # renderPipeline, filterString, editDocument, download, imageLoading
├── locales/         # en.json — all UI strings
└── plugins/         # vuetify (themes/defaults), i18n, pinia
```

```
