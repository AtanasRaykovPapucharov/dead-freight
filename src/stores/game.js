import { defineStore } from 'pinia'
import { scenes } from '@/story/scenes'
import * as engine from '@/story/engine'
import { DEDUCTIONS, PEOPLE } from '@/story/data'
import { useLibraryStore } from './library'

const clone = (o) => JSON.parse(JSON.stringify(o))

export const useGameStore = defineStore('game', {
  persist: true,
  state: () => ({
    s: null, // the engine state, see story/engine.js
    checkpoint: null, // a copy from the start of the current act
    unread: { notes: false, hero: false }
  }),

  getters: {
    active: (st) => !!st.s && !st.s.ended,
    scene: (st) => (st.s ? scenes[st.s.scene] : null),
    choices: (st) => (st.s ? engine.available(st.s) : []),
    leads () { return this.choices.filter((c) => c.lead) },
    leadsLeft () { return this.scene?.hub ? this.scene.hub.slots.length - this.s.hub.done.length : 0 },
    proof: (st) => (st.s ? engine.proof(st.s) : 0),
    caseLevel () { return this.proof >= 9 ? 3 : this.proof >= 6 ? 2 : this.proof >= 3 ? 1 : 0 },
    /** Links the hero could make right now with the clues he holds. */
    openLinks: (st) => Object.entries(DEDUCTIONS)
      .filter(([id, pair]) => !st.s.deductions.includes(id) && pair.every((c) => st.s.clues.includes(c))).length,
    people: (st) => PEOPLE.filter((id) => st.s?.met.includes(id))
  },

  actions: {
    start (hero) {
      this.s = engine.newState(hero)
      this.checkpoint = clone(this.s)
      this.unread = { notes: false, hero: false }
    },
    odds (choice) { return engine.odds(this.s, choice) },
    roll (choice) { return engine.rollDice(this.s, choice) },
    spendLuck () { this.s.luck-- },

    choose (choice, result) {
      const act = this.s.act
      engine.choose(this.s, choice, result)
      const kinds = this.s.changes.map((c) => c.type)
      if (kinds.includes('clue')) this.unread.notes = true
      if (kinds.includes('point')) this.unread.hero = true
      if (this.s.act !== act) this.checkpoint = clone(this.s)
      if (this.s.ended) useLibraryStore().foundEnding(this.s.ended)
    },
    meet (ids) {
      for (const id of ids) if (PEOPLE.includes(id) && !this.s.met.includes(id)) this.s.met.push(id)
    },
    deduce (a, b) {
      const id = engine.deduce(this.s, a, b)
      if (id && this.s.points) this.unread.hero = true
      return id
    },
    raise (skill) { return engine.raise(this.s, skill) },
    drink () { return engine.drink(this.s) },
    retry () { this.s = clone(this.checkpoint) },
    load (game) {
      this.s = clone(game.s)
      this.checkpoint = clone(game.checkpoint)
    }
  }
})
