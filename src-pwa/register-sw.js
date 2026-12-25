// Offline play. When a new version arrives the page is told, and the player decides when to reload.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    const reg = await navigator.serviceWorker.register(import.meta.env.QUASAR_SERVICE_WORKER_FILE).catch(() => null)
    reg?.addEventListener('updatefound', () => {
      const fresh = reg.installing
      fresh?.addEventListener('statechange', () => {
        if (fresh.state === 'installed' && navigator.serviceWorker.controller) window.dispatchEvent(new CustomEvent('df:update'))
      })
    })
  })
}
