import { computed, ref } from 'vue'

/** The browser offers installation once, early. Keep the offer until the player wants it. */
const offer = ref(null)
const installed = ref(window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true)
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer.value = e })
window.addEventListener('appinstalled', () => { installed.value = true; offer.value = null })

const apple = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export function useInstall () {
  return {
    installed,
    /** 'button' where the browser can do it, 'apple' where it takes the Share menu, otherwise null. */
    way: computed(() => (installed.value ? null : offer.value ? 'button' : apple && location.protocol === 'https:' ? 'apple' : null)),
    async install () {
      const e = offer.value
      if (!e) return
      offer.value = null
      await e.prompt()
    }
  }
}
