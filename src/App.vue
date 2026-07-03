<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <v-app>
    <v-app-bar :title="t('app.title')" />

    <v-main>
      <v-container> Content </v-container>
    </v-main>
  </v-app>
</template>
