import type { Adjustments } from '@/types/editor'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { DEFAULT_ADJUSTMENTS } from '@/types/editor'
import { buildFilterString } from '@/utils/filterString'

export const useEditorStore = defineStore('editor', () => {
  // --- State ---
  const originalUrl = ref<string | null>(null) // The untouched original — never mutated
  const sourceName = ref('')
  const sourceWidth = ref(0)
  const sourceHeight = ref(0)

  const adjustments = ref<Adjustments>({ ...DEFAULT_ADJUSTMENTS })

  // --- Getters ---
  const hasImage = computed(() => originalUrl.value !== null)
  const previewUrl = computed(() => originalUrl.value)
  const previewFilter = computed(() => buildFilterString(adjustments.value))

  // --- Actions ---
  async function loadImage(file: File): Promise<void> {
    disposeUrls()

    originalUrl.value = URL.createObjectURL(file)
    sourceName.value = file.name

    // Read natural dimensions for later use in crop validation and JSON metadata
    const image = new Image()
    image.src = originalUrl.value
    await image.decode()
    sourceWidth.value = image.naturalWidth
    sourceHeight.value = image.naturalHeight
  }

  // Immutable update keeps reactivity predictable and state easy to reason about
  function setAdjustment(key: keyof Adjustments, value: number): void {
    adjustments.value = { ...adjustments.value, [key]: value }
  }

  function disposeUrls(): void {
    if (originalUrl.value) URL.revokeObjectURL(originalUrl.value)
    originalUrl.value = null
  }

  return {
    originalUrl,
    sourceName,
    sourceWidth,
    sourceHeight,
    adjustments,
    hasImage,
    previewUrl,
    previewFilter,
    loadImage,
    setAdjustment,
    disposeUrls,
  }
})
