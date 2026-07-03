<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'

const { t } = useI18n()
const editor = useEditorStore()

async function onFileSelected(files: File | File[]): Promise<void> {
  // v-file-input can emit a single File or an array depending on `multiple` prop
  const file = Array.isArray(files) ? files[0] : files
  if (file) await editor.loadImage(file)
}
</script>

<template>
  <v-sheet class="d-flex flex-column align-center justify-center pa-8" min-height="400" rounded>
    <v-icon class="mb-4" color="medium-emphasis" icon="mdi-image-plus" size="64" />
    <p class="text-body-1 text-medium-emphasis mb-6">{{ t('upload.cta') }}</p>

    <v-file-input
      accept="image/png,image/jpeg,image/webp"
      :hint="t('upload.hint')"
      :label="t('upload.label')"
      persistent-hint
      prepend-icon=""
      @update:model-value="onFileSelected"
    />
  </v-sheet>
</template>

<style lang="scss" scoped>
.v-file-input {
  max-width: 320px;
}
</style>
