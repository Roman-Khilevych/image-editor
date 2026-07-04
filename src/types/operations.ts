/** Crop rectangle in ORIGINAL image pixel coordinates. */
export interface CropOperation {
  type: 'crop'
  x: number
  y: number
  width: number
  height: number
}

/** Percentage-based adjustments; 100 = neutral (no visible effect). */
export interface AdjustOperation {
  type: 'adjust'
  brightness: number
  contrast: number
  saturation: number
}

export const FILTER_PRESETS = ['grayscale', 'sepia'] as const
export type FilterPreset = (typeof FILTER_PRESETS)[number]
export interface FilterOperation {
  type: 'filter'
  name: FilterPreset
}

/** Discriminated union of all edit operations. */
export type Operation = CropOperation | AdjustOperation | FilterOperation

/** Serializable edit recipe for the JSON export. */
export interface EditDocument {
  version: 1
  source: {
    name: string
    width: number
    height: number
  }
  operations: Operation[]
}
