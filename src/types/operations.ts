/** Crop rectangle in ORIGINAL image pixel coordinates. */
export interface CropOperation {
  type: 'crop'
  x: number
  y: number
  width: number
  height: number
}

/** Discriminated union of all edit operations. */
export type Operation = CropOperation
