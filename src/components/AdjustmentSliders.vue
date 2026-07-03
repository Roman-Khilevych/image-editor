<script setup lang="ts">
import type { SliderConfig } from '@/types/editor'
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
    <div class="text-subtitle-1 mb-2">{{ t('adjustments.title') }}</div>

    <v-slider
      v-for="slider in sliders"
      :key="slider.key"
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
</template>
