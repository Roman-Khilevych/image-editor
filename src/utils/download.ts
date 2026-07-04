/** Strips path fragments and unsafe characters from a user-provided file name. */
const MAX_FILENAME_LENGTH = 200 // stay well under the 255-byte OS limit
export function sanitizeFileName(name: string): string {
  const withoutExtension = name.replace(/\.[^.]+$/, '')
  const safe = withoutExtension
    .replace(/[^\w\- ]+/g, '_')
    .trim()
    .slice(0, MAX_FILENAME_LENGTH)
  return safe.length > 0 ? safe : 'image'
}

/** Triggers a browser file download for a Blob, then releases the temporary URL. */
export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = fileName
  anchor.click()
  URL.revokeObjectURL(url)
}
