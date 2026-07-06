<script setup lang="ts">
import type { SliderConfig } from '@/types/ui'
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'

const { t } = useI18n()
const editor = useEditorStore()
const sliders: SliderConfig[] = [
  { key: 'brightness', labelKey: 'adjustments.brightness' },
  { key: 'contrast', labelKey: 'adjustments.contrast' },
  { key: 'saturation', labelKey: 'adjustments.saturation' },
]
</script>

<template>
  <div>
    <div class="text-primary text-subtitle-2 font-weight-bold text-uppercase mb-2">
      {{ t('adjustments.title') }}
    </div>

    <div class="d-flex flex-column ga-2">
      <v-slider
        v-for="slider in sliders"
        :key="slider.key"
        :color="
          slider.key === 'brightness' ? 'warning' : slider.key === 'contrast' ? 'info' : 'faint'
        "
        data-name="adjustment-slider"
        :disabled="!editor.hasImage"
        :label="t(slider.labelKey)"
        :max="200"
        :min="0"
        :model-value="editor.adjustments[slider.key]"
        :step="1"
        thumb-label
        @update:model-value="editor.setAdjustment(slider.key, $event)"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
[data-name='adjustment-slider'] {
  margin: 0 !important;

  :deep(.v-input__prepend) {
    min-width: 84px;

    .v-slider__label {
      color: rgb(var(--v-theme-on-surface));
      opacity: 1;
    }
  }

  :deep(.v-slider-thumb__label) {
    background: rgb(var(--v-theme-on-surface));
  }
}
</style>
