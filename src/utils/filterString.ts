import type { FilterPreset, Operation } from '@/types/operations.ts'
import { type Adjustments, DEFAULT_ADJUSTMENTS } from '@/types/editor'

/**
 * Builds a filter string valid for BOTH CSS `filter` and canvas `ctx.filter`.
 * Single source of truth — guarantees preview matches export.
 * Only non-neutral values are included to keep the string minimal.
 */
export function buildFilterString(
  adjustments: Adjustments,
  filter: FilterPreset | null = null,
): string {
  const parts: string[] = []

  if (adjustments.brightness !== 100) parts.push(`brightness(${adjustments.brightness}%)`)
  if (adjustments.contrast !== 100) parts.push(`contrast(${adjustments.contrast}%)`)
  if (adjustments.saturation !== 100) parts.push(`saturate(${adjustments.saturation}%)`)
  if (filter) parts.push(`${filter}(100%)`)

  return parts.length > 0 ? parts.join(' ') : 'none'
}

/**
 * Adapter for the render pipeline: extracts adjust + filter values from a bare
 * Operation[] and delegates to buildFilterString.
 */
export function operationsToFilterString(operations: Operation[]): string {
  const adjustOp = operations.find((op) => op.type === 'adjust')
  const filterOp = operations.find((op) => op.type === 'filter')

  const adjustments =
    adjustOp?.type === 'adjust'
      ? {
          brightness: adjustOp.brightness,
          contrast: adjustOp.contrast,
          saturation: adjustOp.saturation,
        }
      : DEFAULT_ADJUSTMENTS

  const filter = filterOp?.type === 'filter' ? filterOp.name : null

  return buildFilterString(adjustments, filter)
}
