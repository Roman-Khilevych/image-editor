<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AdjustmentSliders from '@/components/AdjustmentSliders.vue'
import CropDialog from '@/components/CropDialog.vue'
import ExportPanel from '@/components/ExportPanel.vue'
import FilterSelect from '@/components/FilterSelect.vue'
import ImagePreview from '@/components/ImagePreview.vue'
import ImageUploader from '@/components/ImageUploader.vue'
import { useEditorStore } from '@/stores/editor'

const { t } = useI18n()
const editor = useEditorStore()

/**
 * Bridges the store's nullable errorKey to v-snackbar's boolean v-model:
 * reading derives visibility, writing false (auto-timeout/close) clears the error.
 */
const isErrorVisible = computed({
  get: () => editor.errorKey !== null,
  set: (value: boolean) => {
    if (!value) editor.clearError()
  },
})
</script>

<template>
  <v-app>
    <v-app-bar :title="t('app.title')" />

    <v-main>
      <v-container>
        <v-row>
          <v-col cols="12" md="8">
            <ImageUploader v-if="!editor.hasImage" />
            <ImagePreview v-else />
          </v-col>

          <v-col cols="12" md="4">
            <v-card class="pa-4 d-flex flex-column ga-4" min-height="400">
              <AdjustmentSliders />
              <FilterSelect />
              <CropDialog />

              <v-divider />

              <v-btn
                block
                :disabled="!editor.isDirty"
                variant="outlined"
                @keydown.space.prevent="editor.setShowOriginal(true)"
                @keyup.space="editor.setShowOriginal(false)"
                @mousedown="editor.setShowOriginal(true)"
                @mouseleave="editor.setShowOriginal(false)"
                @mouseup="editor.setShowOriginal(false)"
              >
                {{ t('actions.viewOriginal') }}
              </v-btn>

              <v-btn
                block
                color="error"
                :disabled="!editor.isDirty"
                variant="tonal"
                @click="editor.resetEdits"
              >
                {{ t('actions.reset') }}
              </v-btn>

              <v-divider />

              <ExportPanel />
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <v-snackbar v-model="isErrorVisible" color="error" :timeout="5000">
      {{ editor.errorKey ? t(editor.errorKey) : '' }}
    </v-snackbar>
  </v-app>
</template>
