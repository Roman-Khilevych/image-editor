import type { CropOperation } from './operations.ts'

/** Adjustment values kept as plain state for easy v-model binding to sliders. */
export interface Adjustments {
  brightness: number
  contrast: number
  saturation: number
}

/** Default = neutral (100% = no visible effect). */
export const DEFAULT_ADJUSTMENTS: Adjustments = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
}

/** Crop state stored separately from the operation type discriminator. */
export type CropRect = Omit<CropOperation, 'type'>

/**
 * i18n keys of user-facing errors. The store keeps the KEY (data),
 * components translate it (presentation) — the store stays i18n-agnostic.
 */
export type EditorErrorKey = 'errors.load' | 'errors.export'
