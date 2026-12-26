import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import { partnerTrade } from '@/story/data'
import { parseBlock, test } from '@/story/engine'

const same = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** The suggested name follows the language; a name the player typed stays as it was typed. The partner keeps his own. */
export function useHeroName () {
  const { tm } = useI18n()
  return (s) => {
    const [first, last] = s.named ? [s.first, s.last] : tm(`names.${s.trade}`)
    let [pfirst, plast] = tm(`names.${partnerTrade(s)}`)
    if (same(first, pfirst) || same(last, plast)) [pfirst, plast] = tm('names.spare') // two men with one name would be one too few
    return { first, last, full: `${first} ${last}`.trim(), pfirst, plast, pfull: `${pfirst} ${plast}` }
  }
}

/** What to call anyone in the cast. */
export function usePersonName () {
  const { t } = useI18n()
  const game = useGameStore()
  const nameOf = useHeroName()
  return (id) => (id === 'me' && game.s ? nameOf(game.s).full : id === 'partner' && game.s ? nameOf(game.s).pfull : t(`person.${id}`))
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
