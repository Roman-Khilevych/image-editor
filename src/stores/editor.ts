import type { Adjustments, CropRect } from '@/types/editor'
import type { EditDocument, FilterPreset, Operation } from '@/types/operations'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useObjectUrl } from '@/composables/useObjectUrl'
import { DEFAULT_ADJUSTMENTS } from '@/types/editor'
import { buildEditDocument } from '@/utils/editDocument'
import { buildFilterString } from '@/utils/filterString'
import { loadImageElement } from '@/utils/imageLoading'
import { canvasToBlob, renderToCanvas } from '@/utils/renderPipeline'

export const useEditorStore = defineStore('editor', () => {
  // --- State ---
  const original = useObjectUrl()
  const croppedPreview = useObjectUrl()

  const sourceName = ref('')
  const sourceWidth = ref(0)
  const sourceHeight = ref(0)

  const crop = ref<CropRect | null>(null)
  const adjustments = ref<Adjustments>({ ...DEFAULT_ADJUSTMENTS })
  const filter = ref<FilterPreset | null>(null)
  const showOriginal = ref(false)

  // --- Getters ---
  const hasImage = computed(() => original.url.value !== null)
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
  const isDirty = computed(() => operations.value.length > 0)
  const previewFilter = computed(() =>
    showOriginal.value ? 'none' : buildFilterString(adjustments.value, filter.value),
  )
  const previewUrl = computed(() => {
    if (showOriginal.value) return original.url.value
    return croppedPreview.url.value ?? original.url.value
  })
  const editDocument = computed<EditDocument>(() =>
    buildEditDocument(
      { name: sourceName.value, width: sourceWidth.value, height: sourceHeight.value },
      operations.value,
    ),
  )

  // --- Actions ---
  async function loadImage(file: File): Promise<void> {
    resetEdits()
    sourceName.value = file.name

    const url = original.set(file)
    const image = await loadImageElement(url)
    sourceWidth.value = image.naturalWidth
    sourceHeight.value = image.naturalHeight
  }

  async function setCrop(rect: CropRect): Promise<void> {
    crop.value = rect
    const canvas = await renderToCanvas(original.url.value!, [{ type: 'crop', ...rect }])
    croppedPreview.set(await canvasToBlob(canvas))
  }

  function clearCrop(): void {
    crop.value = null
    croppedPreview.revoke()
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
    croppedPreview.revoke()
  }

  async function exportImageBlob(): Promise<Blob> {
    if (!original.url.value) throw new Error('No image loaded')
    const canvas = await renderToCanvas(original.url.value, operations.value)
    return canvasToBlob(canvas)
  }

  return {
    originalUrl: original.url,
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
  }
})
