<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'

const { t } = useI18n()
const editor = useEditorStore()
</script>

<template>
  <v-sheet class="d-flex justify-center align-center pa-2" min-height="400" rounded>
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
</style>
