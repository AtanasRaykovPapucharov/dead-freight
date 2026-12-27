// Offline play. A new version waits in the background until the player agrees to reload,
// so a game in progress never loses the files it was started with.
// Game Book Hub: на служебния адрес (*.vercel.app) без service worker – иначе пазачът не може да пренасочи към хъба
if ('serviceWorker' in navigator && !/\.vercel\.app$/.test(location.hostname)) {
  const sw = navigator.serviceWorker
  let mine = !!sw.controller // false on the very first visit, when there is nothing to update yet
  let told = false
  let agreed = false

  const tell = (go) => {
    if (told) return
    told = true
    window.dispatchEvent(new CustomEvent('df:update', { detail: () => { agreed = true; go() } }))
  }
  const watch = (worker) => {
    const ready = () => { if (worker.state === 'installed' && mine) tell(() => worker.state === 'installed' ? worker.postMessage({ type: 'SKIP_WAITING' }) : location.reload()) }
    ready()
    worker.addEventListener('statechange', ready)
  }

  sw.addEventListener('controllerchange', () => {
    if (agreed) location.reload()
    else if (mine) tell(() => location.reload()) // the browser switched by itself between two pages
    mine = true
  })

  window.addEventListener('load', async () => {
    const reg = await sw.register(import.meta.env.QUASAR_SERVICE_WORKER_FILE).catch(() => null)
    if (!reg) return
    for (const worker of [reg.waiting, reg.installing]) if (worker) watch(worker)
    reg.addEventListener('updatefound', () => reg.installing && watch(reg.installing))
    // Ask now, and again whenever the player comes back to a game left open.
    const ask = () => { if (!document.hidden && navigator.onLine) reg.update().catch(() => {}) }
    ask()
    document.addEventListener('visibilitychange', ask)
  })
}
