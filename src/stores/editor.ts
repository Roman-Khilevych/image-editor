import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useEditorStore = defineStore('editor', () => {
  // --- State ---
  const originalUrl = ref<string | null>(null) // The untouched original — never mutated
  const sourceName = ref('')
  const sourceWidth = ref(0)
  const sourceHeight = ref(0)

  // --- Getters ---
  const hasImage = computed(() => originalUrl.value !== null)
  const previewUrl = computed(() => originalUrl.value)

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

  function disposeUrls(): void {
    if (originalUrl.value) URL.revokeObjectURL(originalUrl.value)
    originalUrl.value = null
  }

  return {
    originalUrl,
    sourceName,
    sourceWidth,
    sourceHeight,
    hasImage,
    previewUrl,
    loadImage,
    disposeUrls,
  }
})
