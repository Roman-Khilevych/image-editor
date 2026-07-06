<script setup lang="ts">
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
</script>
<template>
  <v-main>
    <v-row class="pa-0 pa-md-2 pa-lg-4">
      <v-col class="pa-4 pr-md-2 pr-lg-4" cols="12" md="8">
        <ImageUploader v-if="!editor.hasImage" />
        <ImagePreview v-else />
      </v-col>

      <v-col class="pa-4 pt-0 pt-md-4 pl-md-2 pl-lg-4" cols="12" md="4">
        <v-card class="pa-4 d-flex flex-column ga-4" min-height="520" rounded="lg" variant="flat">
          <AdjustmentSliders />
          <FilterSelect />
          <CropDialog />

          <v-divider />

          <div class="text-primary text-subtitle-2 font-weight-bold text-uppercase mb-2">
            {{ t('actions.label') }}
          </div>

          <v-btn
            block
            color="info"
            :disabled="!editor.isDirty"
            prepend-icon="mdi-eye"
            size="large"
            variant="outlined"
            @keydown.space.prevent="editor.setShowOriginal(true)"
            @keyup.space="editor.setShowOriginal(false)"
            @mousedown="editor.setShowOriginal(true)"
            @mouseleave="editor.setShowOriginal(false)"
            @mouseup="editor.setShowOriginal(false)"
            @touchcancel="editor.setShowOriginal(false)"
            @touchend="editor.setShowOriginal(false)"
            @touchstart="editor.setShowOriginal(true)"
          >
            {{ t('actions.viewOriginal') }}
          </v-btn>

          <v-btn
            block
            color="error"
            :disabled="!editor.isDirty"
            prepend-icon="mdi-restore"
            size="large"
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
  </v-main>
</template>
