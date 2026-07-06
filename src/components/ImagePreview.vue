<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'

const { t } = useI18n()
const editor = useEditorStore()
</script>

<template>
  <v-sheet
    class="d-flex justify-center align-center rounded-lg border border-md border-primary border-opacity-100 position-relative"
    min-height="520"
    rounded
  >
    <div
      class="position-absolute top-0 start-0 w-100 d-flex justify-space-between pa-4"
      data-name="preview-info"
    >
      <div class="d-flex ga-2 pa-0">
        <v-chip
          class="bg-surface text-muted"
          data-name="source-name-chip"
          prepend-icon="mdi-image-outline"
          :text="editor.sourceName"
          variant="outlined"
        />

        <v-chip
          class="bg-surface text-muted"
          :text="`${editor.displayWidth} x ${editor.displayHeight} px`"
          variant="outlined"
        />
      </div>

      <v-chip
        v-if="editor.showOriginal"
        class="my-1 flex-shrink-0 bg-primary font-weight-bold text-uppercase"
        :text="t('preview.original')"
        variant="elevated"
      />
    </div>
    <!-- CSS filter = zero-cost, GPU-accelerated live preview; -->
    <img
      v-if="editor.previewUrl"
      :alt="t('preview.alt')"
      :src="editor.previewUrl"
      :style="{
        filter: editor.previewFilter,
      }"
    />
  </v-sheet>
</template>

<style lang="scss" scoped>
.v-sheet img {
  max-width: 100%;
  max-height: 70vh;
  display: block;
  object-fit: contain;
}

[data-name='preview-info'] {
  z-index: 1;
}

[data-name='source-name-chip'] {
  :deep(.v-chip__content) {
    display: block;
    max-width: 200px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: rgb(var(--v-theme-on-surface));
  }

  :deep(.v-icon) {
    color: rgb(var(--v-theme-primary));
  }
}
</style>
