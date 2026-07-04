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
  } finally {
    isExporting.value = false
  }
}
</script>

<template>
  <v-btn
    block
    color="primary"
    :disabled="!editor.hasImage"
    :loading="isExporting"
    prepend-icon="mdi-download"
    @click="exportImage"
  >
    {{ t('export.image') }}
  </v-btn>
</template>
