import { defineStore } from 'pinia'
import { reportEnding } from '../hub.js'

/** What outlives a single game: endings found and the hero's manual saves. */
export const useLibraryStore = defineStore('library', {
  persist: true,
  state: () => ({
    endings: [],
    slots: [null, null, null],
    seen: {}, // scene id -> 1, over all games
    taken: {}, // 'scene:choice' -> 1, over all games
    clips: {}, // article id -> 1, over all games
    hero: null // the last hero who walked out of the first case, see carryOver()
  }),
  actions: {
    foundEnding (id) {
      if (!this.endings.includes(id)) {
        this.endings.push(id)
        reportEnding(id) // Game Book Hub: откритият финал в профила
      }
    },
    remember (s) {
      for (const id of Object.keys(s.visits)) this.seen[id] = 1
      for (const e of s.log) this.taken[`${e.scene}:${e.index}`] = 1
    },
    clip (articles) {
      for (const a of articles) this.clips[a.id] = 1
    },
    write (index, game) {
      this.slots[index] = { at: Date.now(), game: JSON.parse(JSON.stringify(game)) }
    }
  }
})
