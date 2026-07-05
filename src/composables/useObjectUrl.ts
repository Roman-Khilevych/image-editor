import { ref } from 'vue'

/** Owns the lifecycle of a single object URL */
export function useObjectUrl() {
  const url = ref<string | null>(null)

  function set(source: Blob | File): string {
    revoke()
    url.value = URL.createObjectURL(source)
    return url.value
  }

  function revoke(): void {
    if (url.value) URL.revokeObjectURL(url.value)
    url.value = null
  }

  return { url, set, revoke }
}
