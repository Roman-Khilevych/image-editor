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

/** Discriminated union of all edit operations. */
export type Operation = CropOperation | AdjustOperation
