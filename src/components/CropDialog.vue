<script setup lang="ts">
import Cropper from 'cropperjs'
import { onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'
import 'cropperjs/dist/cropper.css'

const { t } = useI18n()
const editor = useEditorStore()

const isOpen = ref(false)
const imageRef = ref<HTMLImageElement | null>(null)
let cropper: Cropper | null = null

function initCropper(): void {
  if (!imageRef.value) return

  cropper = new Cropper(imageRef.value, {
    viewMode: 1,
    ready: () => cropper?.setData({ ...editor.crop, rotate: 0, scaleX: 1, scaleY: 1 }),
  })
}

async function applyCrop(): Promise<void> {
  if (!cropper) return
  // getData(true) returns integer coordinates in ORIGINAL image space
  const { x, y, width, height } = cropper.getData(true)
  await editor.setCrop({ x, y, width, height })
  isOpen.value = false
}

async function clearCrop(): Promise<void> {
  await editor.clearCrop()
  isOpen.value = false
}

function destroyCropper(): void {
  cropper?.destroy()
  cropper = null
}

// Guard against memory leak if the component unmounts while the dialog is open
onBeforeUnmount(destroyCropper)
</script>

<template>
  <v-btn block :disabled="!editor.hasImage" prepend-icon="mdi-crop" @click="isOpen = true">
    {{ t('crop.open') }}
  </v-btn>

  <v-dialog
    v-model="isOpen"
    max-width="900"
    @after-enter="initCropper"
    @after-leave="destroyCropper"
  >
    <v-card :title="t('crop.title')">
      <v-card-text>
        <!--
          Cropper sizes its container from the image's PARENT element.
          This wrapper shrinks to the displayed image size (fit-content),
          so the cropper matches the image instead of filling the dialog width.
        -->
        <div class="cropper-wrapper">
          <img
            v-if="editor.originalUrl"
            ref="imageRef"
            :alt="t('crop.title')"
            :src="editor.originalUrl"
          />
        </div>
      </v-card-text>

      <v-card-actions>
        <v-btn v-if="editor.crop" color="warning" @click="clearCrop">
          {{ t('crop.clear') }}
        </v-btn>

        <v-spacer />

        <v-btn @click="isOpen = false">{{ t('crop.cancel') }}</v-btn>
        <v-btn color="primary" @click="applyCrop">{{ t('crop.apply') }}</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style lang="scss" scoped>
.cropper-wrapper {
  width: fit-content;
  max-width: 100%;
  margin: 0 auto;
}

img {
  display: block;
  max-width: 100%;
  max-height: 65vh;
}
</style>
