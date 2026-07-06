<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from 'vuetify'

const { t } = useI18n()
const theme = useTheme()
const selectedTheme = ref<'liveArtDark' | 'liveArtLight'>('liveArtDark')
theme.change(selectedTheme.value)

function toggleTheme(): void {
  const nextTheme = theme.global.current.value.dark ? 'liveArtLight' : 'liveArtDark'
  theme.change(nextTheme)
  selectedTheme.value = nextTheme
}
</script>

<template>
  <v-app-bar border color="surface" flat>
    <v-container class="d-flex align-center">
      <div class="d-flex align-center ga-2 ml-md-2">
        <v-icon color="primary"> mdi-palette-swatch</v-icon>

        <v-app-bar-title>
          <div class="d-flex align-center">
            <span>{{ t('app.title') }}</span>
            <span class="mx-2 text-muted d-none d-sm-inline">—</span>
            <span class="d-none d-sm-inline text-body-1 text-muted">{{ t('app.subTitle') }}</span>
          </div>
        </v-app-bar-title>
      </div>

      <v-spacer />

      <div class="d-flex align-center ga-2 mr-md-2">
        <v-btn
          :aria-label="$t('app.toggleTheme')"
          :icon="theme.global.current.value.dark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
          @click="toggleTheme"
        />
      </div>
    </v-container>
  </v-app-bar>
</template>
