import { createI18n } from 'vue-i18n'
import en from '@/locales/en.json'

// legacy: false enables Composition API mode (useI18n / t())
export default createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en },
})
