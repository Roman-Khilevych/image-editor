import type { Adjustments } from '@/types/editor'

/**
 * Builds a filter string valid for BOTH CSS `filter` and canvas `ctx.filter`.
 * Single source of truth — guarantees preview matches export.
 * Only non-neutral values are included to keep the string minimal.
 */
export function buildFilterString(adjustments: Adjustments): string {
  const parts: string[] = []

  if (adjustments.brightness !== 100) parts.push(`brightness(${adjustments.brightness}%)`)
  if (adjustments.contrast !== 100) parts.push(`contrast(${adjustments.contrast}%)`)
  if (adjustments.saturation !== 100) parts.push(`saturate(${adjustments.saturation}%)`)

  return parts.length > 0 ? parts.join(' ') : 'none'
}
