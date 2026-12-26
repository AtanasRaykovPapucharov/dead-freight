const PREFIX = 'dead-freight:1:'

/** Pinia plugin: stores declared with `persist` survive a reload. `persist.wake` may bring an old record up to date first. */
export function persist ({ store, options }) {
  if (!options.persist) return
  const key = PREFIX + store.$id
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved) {
      options.persist.wake?.(saved)
      store.$patch(saved)
    }
  } catch { /* private mode or a damaged record: start clean */ }
  store.$subscribe((_, state) => {
    try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* storage is full or blocked */ }
  }, { detached: true })
}
