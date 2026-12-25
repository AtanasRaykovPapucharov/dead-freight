import { defineStore } from 'pinia'

/** What outlives a single game: endings found and the hero's manual saves. */
export const useLibraryStore = defineStore('library', {
  persist: true,
  state: () => ({ endings: [], slots: [null, null, null] }),
  actions: {
    foundEnding (id) {
      if (!this.endings.includes(id)) this.endings.push(id)
    },
    write (index, game) {
      this.slots[index] = { at: Date.now(), game: JSON.parse(JSON.stringify(game)) }
    }
  }
})
