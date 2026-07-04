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
    :disabled="!editor.hasImage"
    item-title="title"
    item-value="value"
    :items="items"
    :label="t('filters.title')"
    :model-value="editor.filter"
    @update:model-value="editor.setFilter($event)"
  />
</template>
