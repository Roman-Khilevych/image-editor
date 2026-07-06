<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'
import { downloadBlob, sanitizeFileName } from '@/utils/download'

const { t } = useI18n()
const editor = useEditorStore()
const isExporting = ref(false)

async function exportImage(): Promise<void> {
  isExporting.value = true
  try {
    const blob = await editor.exportImageBlob()
    downloadBlob(blob, `${sanitizeFileName(editor.sourceName)}-edited.png`)
  } catch {
    // Error is already surfaced via the store's errorKey (snackbar in App.vue);
    // catching here just prevents an unhandled promise rejection
  } finally {
    isExporting.value = false
  }
}

function exportJson(): void {
  const json = JSON.stringify(editor.editDocument, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  downloadBlob(blob, `${sanitizeFileName(editor.sourceName)}-operations.json`)
}
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <div class="text-primary text-subtitle-2 font-weight-bold text-uppercase mb-2">
      {{ t('export.label') }}
    </div>

    <v-btn
      block
      color="primary"
      :disabled="!editor.hasImage"
      :loading="isExporting"
      prepend-icon="mdi-download"
      size="large"
      @click="exportImage"
    >
      {{ t('export.image') }}
    </v-btn>

    <v-btn
      block
      :disabled="!editor.hasImage"
      prepend-icon="mdi-code-json"
      size="large"
      variant="outlined"
      @click="exportJson"
    >
      {{ t('export.json') }}
    </v-btn>
  </div>
</template>
