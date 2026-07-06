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
  <v-sheet
    class="d-flex flex-column align-center justify-center pa-8 rounded-lg border border-md border-dashed border-primary border-opacity-100 position-relative ga-6"
    min-height="520"
    rounded
  >
    <div class="pa-6 rounded-circle" data-name="upload-icon">
      <v-icon color="primary" icon="mdi-image-plus" size="48" />
    </div>

    <div class="d-flex flex-column justify-center ga-2 text-center">
      <p class="text-h5 font-weight-bold">{{ t('upload.label') }}</p>
      <p class="text-body-1 text-muted">{{ t('upload.subLabel') }}</p>
    </div>

    <v-chip
      class="font-weight-bold text-uppercase text-body-1"
      color="primary"
      prepend-icon="mdi-folder-open"
      rounded="lg"
      size="x-large"
      variant="elevated"
    >
      {{ t('upload.cta') }}
    </v-chip>

    <v-chip-group>
      <v-chip class="text-muted" :text="$t('upload.formats.png')" variant="outlined" />
      <v-chip class="text-muted" :text="$t('upload.formats.jpeg')" variant="outlined" />
      <v-chip class="text-muted" :text="$t('upload.formats.webp')" variant="outlined" />
    </v-chip-group>

    <v-file-input
      accept="image/png,image/jpeg,image/webp"
      class="position-absolute w-100 h-100"
      data-name="upload-file-input"
      prepend-icon=""
      @update:model-value="onFileSelected"
    />
  </v-sheet>
</template>

<style lang="scss" scoped>
[data-name='upload-file-input'] :deep(.v-input__details) {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1;
}

[data-name='upload-icon'] {
  background-color: rgba(var(--v-theme-primary), 0.14);
}
</style>
