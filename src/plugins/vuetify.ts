/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
import { createVuetify } from 'vuetify'
// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'liveArtDark',
    themes: {
      liveArtDark: {
        dark: true,
        colors: {
          background: '#0E0E10',
          surface: '#17171B',
          'surface-bright': '#1F1F24',
          'surface-light': '#141416',
          'surface-variant': '#2B2B31',
          primary: '#A5A86E',
          'on-primary': '#16160F',
          'on-surface': '#EDEDEA',
          secondary: '#8FB39E',
          muted: '#8F8F88',
          faint: '#6E6E68',
          'on-surface-var': '#B8B8B2',
          error: '#D07A7A',
          warning: '#D4BC74',
          info: '#6E9080',
        },
        variables: {
          'border-color': '#FFFFFF',
          'border-opacity': 0.07,
          'high-emphasis-opacity': 0.92,
          'medium-emphasis-opacity': 0.62,
          'disabled-opacity': 0.38,
        },
      },
      liveArtLight: {
        dark: false,
        colors: {
          background: '#F2F2EE',
          surface: '#FFFFFF',
          'surface-bright': '#FFFFFF',
          'surface-light': '#E4E4DE',
          'surface-variant': '#E4E4DE',
          primary: '#7C8A45',
          'on-primary': '#FFFFFF',
          'on-surface': '#1A1A16',
          secondary: '#4A7A60',
          muted: '#7A7A72',
          faint: '#9A9A90',
          'on-surface-var': '#5A5A52',
          error: '#C15C5C',
          warning: '#B08C28',
          info: '#4A7A60',
        },
        variables: {
          'border-color': '#000000',
          'border-opacity': 0.07,
          'high-emphasis-opacity': 0.87,
          'medium-emphasis-opacity': 0.6,
          'disabled-opacity': 0.38,
        },
      },
    },
  },
  defaults: {
    VContainer: { fluid: true, maxWidth: '1440px' },
    VCard: { rounded: 'xl', variant: 'flat', border: true },
    VBtn: { rounded: 'lg' },
    VSelect: { variant: 'outlined', rounded: 'lg', density: 'comfortable' },
    VTextField: { variant: 'outlined', rounded: 'lg' },
    VChip: { size: 'small' },
    VSlider: { hideDetails: true, thumbLabel: true, trackColor: '#2B2B31' },
  },
})
