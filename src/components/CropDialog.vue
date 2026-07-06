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
const cropperWidth = ref(0)
const cropperHeight = ref(0)

function initCropper(): void {
  if (!imageRef.value) return

  cropper = new Cropper(imageRef.value, {
    viewMode: 1,
    crop(event) {
      cropperWidth.value = Math.round(event.detail.width)
      cropperHeight.value = Math.round(event.detail.height)
    },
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
  <v-btn
    block
    color="primary"
    :disabled="!editor.hasImage"
    prepend-icon="mdi-crop"
    size="large"
    variant="outlined"
    @click="isOpen = true"
  >
    {{ t('crop.open') }}
  </v-btn>

  <v-dialog
    v-model="isOpen"
    max-width="900"
    min-height="520"
    @after-enter="initCropper"
    @after-leave="destroyCropper"
  >
    <v-card :title="t('crop.title')">
      <v-card-text class="d-flex align-center justify-center">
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

      <v-chip
        class="bg-surface text-primary font-weight-bold mb-6 w-content mx-auto"
        size="large"
        :text="`${cropperWidth} x ${cropperHeight} px`"
        variant="outlined"
      />

      <div class="px-4 pb-4">
        <v-divider />
      </div>

      <v-card-actions
        class="pa-4 pt-0 flex-wrap flex-sm-nowrap justify-space-between justify-sm-end gc-0 gc-sm-2"
      >
        <v-btn
          v-if="editor.crop"
          class="w-100 w-sm-auto"
          color="warning"
          prepend-icon="mdi-crop-free"
          @click="clearCrop"
        >
          {{ t('crop.clear') }}
        </v-btn>

        <v-spacer class="d-none d-sm-block" />

        <v-btn class="w-50 w-sm-auto" @click="isOpen = false">{{ t('crop.cancel') }}</v-btn>

        <v-btn
          class="font-weight-bold w-50 w-sm-auto"
          color="primary"
          variant="flat"
          @click="applyCrop"
          >{{ t('crop.apply') }}</v-btn
        >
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

:deep(.v-overlay__scrim) {
  opacity: 0.95;
}

:deep(.cropper-point) {
  background-color: rgb(var(--v-theme-primary));
}

:deep(.cropper-line) {
  background-color: rgb(var(--v-theme-primary));
}

:deep(.cropper-view-box) {
  outline: 1px solid rgb(var(--v-theme-primary));
}
</style>
