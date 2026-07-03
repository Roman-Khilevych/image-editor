<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import ImagePreview from '@/components/ImagePreview.vue'
import ImageUploader from '@/components/ImageUploader.vue'
import { useEditorStore } from '@/stores/editor.ts'

const { t } = useI18n()
const editor = useEditorStore()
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
            <v-card class="pa-4" min-height="400">
              <!-- TODO: add controls -->
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>
