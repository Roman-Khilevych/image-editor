import type { Adjustments, CropRect } from '@/types/editor'
import type { EditDocument, FilterPreset, Operation } from '@/types/operations'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { DEFAULT_ADJUSTMENTS } from '@/types/editor'
import { buildFilterString } from '@/utils/filterString'
import { loadImageElement } from '@/utils/imageLoading'
import { canvasToBlob, renderToCanvas } from '@/utils/renderPipeline'

export const useEditorStore = defineStore('editor', () => {
  // --- State ---
  const originalUrl = ref<string | null>(null) // The untouched original — never mutated
  const sourceName = ref('')
  const sourceWidth = ref(0)
  const sourceHeight = ref(0)

  const crop = ref<CropRect | null>(null)
  const adjustments = ref<Adjustments>({ ...DEFAULT_ADJUSTMENTS })
  const filter = ref<FilterPreset | null>(null)
  const showOriginal = ref(false)
  const croppedPreviewUrl = ref<string | null>(null)

  // --- Getters ---
  const hasImage = computed(() => originalUrl.value !== null)
  const isDirty = computed(() => {
    const { brightness, contrast, saturation } = adjustments.value
    return (
      crop.value !== null ||
      filter.value !== null ||
      brightness !== 100 ||
      contrast !== 100 ||
      saturation !== 100
    )
  })
  const operations = computed<Operation[]>(() => {
    const ops: Operation[] = []

    if (crop.value) {
      ops.push({ type: 'crop', ...crop.value })
    }

    const { brightness, contrast, saturation } = adjustments.value
    if (brightness !== 100 || contrast !== 100 || saturation !== 100) {
      ops.push({ type: 'adjust', brightness, contrast, saturation })
    }

    if (filter.value) {
      ops.push({ type: 'filter', name: filter.value })
    }

    return ops
  })
  const previewFilter = computed(() =>
    showOriginal.value ? 'none' : buildFilterString(adjustments.value, filter.value),
  )
  const previewUrl = computed(() => {
    if (showOriginal.value) return originalUrl.value
    return croppedPreviewUrl.value ?? originalUrl.value
  })
  const editDocument = computed<EditDocument>(() => ({
    version: 1,
    source: {
      name: sourceName.value,
      width: sourceWidth.value,
      height: sourceHeight.value,
    },
    operations: operations.value,
  }))

  // --- Actions ---
  async function loadImage(file: File): Promise<void> {
    disposeUrls()
    resetEdits()

    originalUrl.value = URL.createObjectURL(file)
    sourceName.value = file.name

    const image = await loadImageElement(originalUrl.value)
    sourceWidth.value = image.naturalWidth
    sourceHeight.value = image.naturalHeight
  }

  async function setCrop(rect: CropRect): Promise<void> {
    crop.value = rect
    await regenerateCroppedPreview()
  }

  async function clearCrop(): Promise<void> {
    crop.value = null
    revokeCroppedPreview()
  }

  function setAdjustment(key: keyof Adjustments, value: number): void {
    adjustments.value = { ...adjustments.value, [key]: value }
  }

  function setFilter(value: FilterPreset | null): void {
    filter.value = value
  }

  function setShowOriginal(value: boolean): void {
    showOriginal.value = value
  }

  function resetEdits(): void {
    crop.value = null
    adjustments.value = { ...DEFAULT_ADJUSTMENTS }
    filter.value = null
    revokeCroppedPreview()
  }

  async function exportImageBlob(): Promise<Blob> {
    if (!originalUrl.value) throw new Error('No image loaded')
    const canvas = await renderToCanvas(originalUrl.value, operations.value)
    return canvasToBlob(canvas)
  }

  // --- Internal helpers ---

  /**
   * Re-renders the crop region to an offscreen canvas and stores it as a blob URL.
   * Filters are NOT applied here — they stay as CSS on top (cheaper and avoids double-applying).
   * Called only when crop rect changes — NOT on every slider tick.
   */
  async function regenerateCroppedPreview(): Promise<void> {
    if (!originalUrl.value || !crop.value) return
    revokeCroppedPreview()

    const canvas = await renderToCanvas(originalUrl.value, [{ type: 'crop', ...crop.value }])
    const blob = await canvasToBlob(canvas)
    croppedPreviewUrl.value = URL.createObjectURL(blob)
  }

  function revokeCroppedPreview(): void {
    if (croppedPreviewUrl.value) URL.revokeObjectURL(croppedPreviewUrl.value)
    croppedPreviewUrl.value = null
  }

  function disposeUrls(): void {
    if (originalUrl.value) URL.revokeObjectURL(originalUrl.value)
    originalUrl.value = null
    revokeCroppedPreview()
  }

  return {
    originalUrl,
    sourceName,
    sourceWidth,
    sourceHeight,
    crop,
    adjustments,
    filter,
    showOriginal,
    hasImage,
    isDirty,
    operations,
    editDocument,
    previewUrl,
    previewFilter,
    loadImage,
    setCrop,
    clearCrop,
    setAdjustment,
    setFilter,
    setShowOriginal,
    resetEdits,
    exportImageBlob,
    disposeUrls,
  }
})
