import { defineBoot } from '#q-app'
import { i18n, setLocale } from '@/i18n'
import { useSettingsStore } from '@/stores/settings'

export default defineBoot(async ({ app, store }) => {
  app.use(i18n)
  await setLocale(useSettingsStore(store).locale)
})
