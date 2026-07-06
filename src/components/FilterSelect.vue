<script setup lang="ts">
import type { FilterPreset } from '@/types/operations'
import type { SelectItem } from '@/types/ui'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'
import { FILTER_PRESETS } from '@/types/operations'

const { t } = useI18n()
const editor = useEditorStore()

const items = computed<SelectItem<FilterPreset | null>[]>(() => [
  { title: t('filters.none'), value: null },
  ...FILTER_PRESETS.map((name) => ({ title: t(`filters.${name}`), value: name })),
])
</script>

<template>
  <v-select
    data-name="filter-select"
    :disabled="!editor.hasImage"
    item-title="title"
    item-value="value"
    :items="items"
    :label="t('filters.title')"
    :model-value="editor.filter"
    variant="underlined"
    @update:model-value="editor.setFilter($event)"
  />
</template>

<style lang="scss" scoped>
[data-name='filter-select'] {
  margin-top: 0.75rem;

  :deep(.v-label.v-field-label) {
    font-size: 0.875rem;
    line-height: 1rem;
    font-weight: bold;
    color: rgb(var(--v-theme-primary));
    text-transform: uppercase;
    opacity: 1;
    transform: translateY(-1.5rem);
  }
}
</style>
