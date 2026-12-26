import { defineStore } from 'pinia'
import { OPENS_CASE_2, scenes } from '@/story/scenes'
import * as engine from '@/story/engine'
import { DEDUCTIONS, PARTNERS, PEOPLE, deductionsFor, partnerTrade } from '@/story/data'
import { published } from '@/story/paper'
import { adviceFor } from '@/story/advice'
import { useLibraryStore } from './library'

const clone = (o) => JSON.parse(JSON.stringify(o))

export const useGameStore = defineStore('game', {
  persist: { wake: (saved) => { engine.upgrade(saved.s); engine.upgrade(saved.checkpoint) } },
  state: () => ({
    s: null, // the engine state, see story/engine.js
    checkpoint: null, // a copy from the start of the current act
    unread: { notes: false, hero: false, paper: false }
  }),

  getters: {
    active: (st) => !!st.s && !st.s.ended,
    caseNo: (st) => st.s?.case || 1,
    scene: (st) => (st.s ? scenes[st.s.scene] : null),
    choices: (st) => (st.s ? engine.available(st.s) : []),
    leads () { return this.choices.filter((c) => c.lead) },
    leadsLeft () { return this.scene?.hub ? this.scene.hub.slots.length - this.s.hub.done.length : 0 },
    proof: (st) => (st.s ? engine.proof(st.s) : 0),
    caseLevel () { return this.proof >= 9 ? 3 : this.proof >= 6 ? 2 : this.proof >= 3 ? 1 : 0 },
    /** Links the hero could make right now with the clues he holds. */
    openLinks: (st) => Object.entries(DEDUCTIONS)
      .filter(([id, pair]) => !st.s.deductions.includes(id) && pair.every((c) => st.s.clues.includes(c))).length,
    allLinks: (st) => deductionsFor(st.s).every((id) => st.s.deductions.includes(id)),
    /** The other hero, once the two have shaken hands. */
    partner: (st) => (st.s?.flags.includes('partner') ? { trade: partnerTrade(st.s), skills: PARTNERS[partnerTrade(st.s)] } : null),
    /** What the hero would jot down as still missing. */
    advice: (st) => (st.s && !st.s.ended ? adviceFor(st.s) : []),
    people: (st) => PEOPLE.filter((id) => st.s?.met.includes(id))
  },

  actions: {
    start (hero) {
      this.s = engine.newState(hero)
      this.checkpoint = clone(this.s)
      this.unread = { notes: false, hero: false, paper: true }
      useLibraryStore().clip(published(this.s))
    },
    startSecondCase () {
      const hero = useLibraryStore().hero
      if (hero) this.start({ ...clone(hero), caseNo: 2 })
    },
    odds (choice, assist) { return engine.odds(this.s, choice, assist) },
    roll (choice, assist) { return engine.rollDice(this.s, choice, assist) },
    canAssist (choice) { return !!this.partner && engine.canAssist(this.s, choice) },
    sendOdds (choice) { return engine.sendOdds(this.s, choice.send) },
    spendAssist () { this.s.assist-- },
    spendLuck () { this.s.luck-- },

    choose (choice, result) {
      const act = this.s.act
      const read = new Set(published(this.s).map((a) => a.id))
      engine.choose(this.s, choice, result)
      const kinds = this.s.changes.map((c) => c.type)
      if (kinds.includes('clue')) this.unread.notes = true
      if (kinds.includes('point')) this.unread.hero = true
      const papers = published(this.s)
      if (papers.some((a) => !read.has(a.id))) {
        this.unread.paper = true
        this.s.changes.push({ type: 'paper' })
      }
      if (this.s.act !== act) this.checkpoint = clone(this.s)
      const library = useLibraryStore()
      library.remember(this.s)
      library.clip(papers)
      if (this.s.ended) library.foundEnding(this.s.ended)
      if (OPENS_CASE_2.includes(this.s.ended)) library.hero = engine.carryOver(this.s)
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
    retry () {
      const level = this.s.level // the way back keeps the difficulty chosen since
      this.s = engine.upgrade(clone(this.checkpoint))
      this.s.level = level
    },
    load (game) {
      this.s = engine.upgrade(clone(game.s))
      this.checkpoint = clone(game.checkpoint)
    }
  }
})
