import type { Adjustments } from './editor'

/** Configuration for a single adjustment slider (UI-only concern). */
export interface SliderConfig {
  key: keyof Adjustments
  labelKey: string
}

/** Configuration for a single select item. */
export interface SelectItem<T> {
  title: string
  value: T
}
