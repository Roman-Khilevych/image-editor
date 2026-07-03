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

/** Configuration for a single adjustment slider. */
export interface SliderConfig {
  key: keyof Adjustments
  labelKey: string
}
