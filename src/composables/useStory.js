import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { parseBlock, test } from '@/story/engine'

/** The suggested name follows the language; a name the player typed stays as it was typed. */
export function useHeroName () {
  const { tm } = useI18n()
  return (s) => {
    const [first, last] = s.named ? [s.first, s.last] : tm(`names.${s.trade}`)
    return { first, last, full: `${first} ${last}`.trim() }
  }
}

/** Turns raw story messages into what the page shows: conditions resolved, names filled in. */
export function useStory () {
  const { tm, rt, locale } = useI18n()
  const game = useGameStore()
  const nameOf = useHeroName()

  const fill = (raw) => rt(raw, nameOf(game.s))
  const blocksOf = (id) => tm(`story.${id}.b`)
    .map((raw, i) => ({ ...parseBlock(raw), key: `${id}-${i}` }))
    .filter((b) => test(game.s, b.cond))
    .map((b) => ({ ...b, text: fill(b.text) }))

  const choiceText = (id, index) => {
    const raw = tm(`story.${id}.c`)[index]
    if (raw === undefined) return ''
    if (typeof raw === 'string') return fill(raw)
    const variant = raw.map(parseBlock).find((v) => test(game.s, v.cond))
    return variant ? fill(variant.text) : ''
  }

  const title = computed(() => locale.value && fill(tm(`story.${game.s.scene}.t`)))
  const blocks = computed(() => locale.value && blocksOf(game.s.scene))
  const hero = computed(() => nameOf(game.s))
  return { title, hero, blocks, choiceText, titleOf: (id) => fill(tm(`story.${id}.t`)) }
}
