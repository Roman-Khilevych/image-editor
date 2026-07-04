import type { Operation } from '@/types/operations.ts'
import { loadImageElement } from './imageLoading.ts'

/**
 * Renders original + operations onto a fresh offscreen canvas.
 * This is the ONLY place where operations become pixels —
 */
export async function renderToCanvas(
  sourceUrl: string,
  operations: Operation[],
): Promise<HTMLCanvasElement> {
  const image = await loadImageElement(sourceUrl)

  const crop = operations.find((op) => op.type === 'crop')
  const sx = crop?.x ?? 0
  const sy = crop?.y ?? 0
  const sw = crop?.width ?? image.naturalWidth
  const sh = crop?.height ?? image.naturalHeight

  const canvas = document.createElement('canvas')
  canvas.width = sw
  canvas.height = sh

  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D context is not available')

  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, sw, sh)

  return canvas
}

/** Promisified canvas.toBlob. PNG is lossless — safe for further editing. */
export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Failed to encode canvas to blob'))),
      'image/png',
    )
  })
}
