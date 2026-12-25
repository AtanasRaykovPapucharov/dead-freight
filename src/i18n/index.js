import { createI18n } from 'vue-i18n'
import { Quasar } from 'quasar'

/** Each language, prose included, is its own chunk and is loaded only when asked for. */
const loaders = {
  bg: () => Promise.all([import('./bg/index.js'), import('quasar/lang/bg')]),
  en: () => Promise.all([import('./en/index.js'), import('quasar/lang/en-US')])
}

export const LOCALES = ['bg', 'en']
export const i18n = createI18n({ legacy: false, globalInjection: true, locale: 'bg', messages: {} })

export async function setLocale (locale) {
  const [messages, pack] = await loaders[locale]()
  if (!i18n.global.availableLocales.includes(locale)) i18n.global.setLocaleMessage(locale, messages.default)
  Quasar.lang.set(pack.default)
  i18n.global.locale.value = locale
  document.documentElement.lang = locale // Sofia Sans and Vollkorn switch to Bulgarian letterforms on lang="bg"
  document.title = i18n.global.t('app.title')
}
