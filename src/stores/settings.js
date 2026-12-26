import { defineStore } from 'pinia'
import { Dark } from 'quasar'
import { setLocale } from '@/i18n'

export const useSettingsStore = defineStore('settings', {
  persist: true,
  state: () => ({
    locale: 'bg',
    dark: true,
    textSize: 1,
    atmosphere: true,
    sound: false,
    music: false,
    volume: 60,
    voice: false, // read every new scene aloud
    tips: [] // first-time hints already read
  }),
  actions: {
    async changeLocale (locale) {
      await setLocale(locale)
      this.locale = locale
    },
    tipSeen (id) { if (!this.tips.includes(id)) this.tips.push(id) },
    setDark (dark) {
      this.dark = dark
      this.applyTheme()
    },
    applyTheme () {
      Dark.set(this.dark)
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', this.dark ? '#0e222c' : '#d5dedd')
    }
  }
})
