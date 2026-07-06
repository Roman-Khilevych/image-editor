<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Header from '@/components/Header.vue'
import Main from '@/components/Main.vue'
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
    <v-container>
      <Header />
      <Main />

      <v-snackbar v-model="isErrorVisible" color="error" :timeout="5000">
        {{ editor.errorKey ? t(editor.errorKey) : '' }}
      </v-snackbar>
    </v-container>
  </v-app>
</template>
