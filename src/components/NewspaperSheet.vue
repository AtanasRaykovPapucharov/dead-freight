<template>
  <div class="paper">
    <div class="dates" role="tablist" :aria-label="t('paper.dates')">
      <button v-for="i in list" :key="i.date" type="button" role="tab" :aria-selected="i.date === issue.date" @click="chosen = i.date">
        <b>{{ day(i.date, { day: 'numeric', month: 'short' }) }}</b>{{ day(i.date, { year: 'numeric' }) }}
      </button>
    </div>

    <div class="frame">
      <article class="sheet-paper" :aria-label="`${t('paper.name')}, ${longDate}`">
        <header>
          <p class="ear">{{ t(`paper.weather.${WEATHER[issue.date]}`) }}</p>
          <p class="mast">{{ t('paper.name') }}</p>
          <p class="ear right">{{ t(issue.late ? 'paper.late' : 'paper.morning') }}</p>
          <p class="line"><span>{{ t('paper.issue', { n: number }) }}</span><time :datetime="issue.date">{{ longDate }}</time><span>{{ t('paper.price') }}</span></p>
        </header>

        <div class="columns" :class="{ solo: issue.articles.length === 1 }">
          <section v-for="(a, i) in issue.articles" :key="a.id" :class="a.size">
            <component :is="i ? 'h3' : 'h2'" class="head">{{ fill(text(a).h) }}</component>
            <p v-if="text(a).d" class="deck">{{ fill(text(a).d) }}</p>
            <p class="by"><span>{{ byline(a) }}</span><span>{{ t('paper.page', { n: a.page }) }}</span></p>
            <div v-if="a.art" class="shot"><SceneArt :id="a.art" /></div>
            <div class="body"><p v-for="(b, j) in body(a)" :key="j">{{ b }}</p></div>
            <p v-if="note(a)" class="note"><span class="sr">{{ t('paper.margin') }}: </span>{{ note(a) }}</p>
          </section>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useHeroName } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'
import { caseOf, issueNo, issues, WEATHER } from '@/story/paper'
import { parseBlock, test } from '@/story/engine'

const SceneArt = defineAsyncComponent(() => import('./SceneArt.vue'))

const props = defineProps({ articles: { type: Array, required: true } })
const { t, tm, rt, locale } = useI18n()
const game = useGameStore()
const nameOf = useHeroName()

const list = computed(() => issues([...props.articles]))
const chosen = ref(null)
const issue = computed(() => list.value.find((i) => i.date === chosen.value) || list.value[0])
watch(() => list.value[0]?.date, () => { chosen.value = null }) // a new issue goes on top

const day = (iso, options) => {
  const s = new Intl.DateTimeFormat(locale.value === 'bg' ? 'bg-BG' : 'en-US', { ...options, timeZone: 'UTC' }).format(new Date(iso)).replace(/ г\.$/, '')
  return s[0].toUpperCase() + s.slice(1)
}
const longDate = computed(() => day(issue.value.date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))
const number = computed(() => new Intl.NumberFormat(locale.value === 'bg' ? 'bg-BG' : 'en-US').format(issueNo(issue.value.date)))

const hero = computed(() => nameOf(game.s || { trade: 'pi', named: false }))
const fill = (raw) => rt(raw, hero.value)
const text = (a) => tm(`article.${a.id}`)
/** Conditions are read against the game that is open, and only if it is the same case. */
const holds = (a, cond) => !cond || (!!game.s && caseOf(game.s) === a.case && test(game.s, cond))
const body = (a) => text(a).b.map(parseBlock).filter((b) => holds(a, b.cond)).map((b) => fill(b.text))
const note = (a) => {
  const n = [text(a).n].flat().map(parseBlock).find((v) => holds(a, v.cond))
  return n?.text ? fill(n.text) : ''
}
const byline = (a) => (a.by === 'walt' ? t('paper.by', { name: t('paper.walt') })
  : a.by === 'hero' ? t('paper.by', { name: writer.value }) : t('paper.desk'))
/** The reporter of the two signs, whichever of them the player is. */
const writer = computed(() => {
  if (game.s?.trade === 'rep') return hero.value.full
  return !game.s || game.s.flags.includes('partner') ? hero.value.pfull : t('paper.staff')
})
</script>

<style scoped lang="scss">
/* Newsprint: a grey sheet in the morning, the same sheet under a lamp at night. */
.paper { --news: #eef2f0; --ink: #14262f; --soft: #45585f; --rule: #14262f; --red: #97203a; container-type: inline-size; }
body.body--dark .paper { --news: #bcc8c5; --ink: #0d1c24; --soft: #30434a; --red: #7c1a30; }

.dates { display: flex; gap: 0; overflow-x: auto; overscroll-behavior-x: contain; border-bottom: 1px solid var(--line); margin-bottom: 18px;
  button { flex: none; min-width: 84px; min-height: 60px; padding: 8px 14px; background: none; border: 0; color: var(--muted); font: 500 1rem/1.15 var(--ui); cursor: pointer; text-align: left; b { display: block; font: 800 1.5rem/1 var(--display); } }
  button:hover { color: var(--text); }
  [aria-selected='true'] { color: var(--text); box-shadow: inset 0 -6px 0 var(--taxi); }
}
.sheet-paper { background: var(--news); color: var(--ink); padding: 22px clamp(16px, 4cqi, 44px) 34px; }
header { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 0 16px; }
.mast { font: 900 clamp(2rem, 9.4cqi, 5.25rem)/1 var(--prose); letter-spacing: -.02em; text-align: center; }
.ear { font: 500 1rem/1.2 var(--ui); max-width: 9rem; &.right { justify-self: end; text-align: right; } }
.line { grid-column: 1 / -1; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 16px; margin-top: 12px; padding: 7px 0 6px; border-top: 1px solid var(--rule); border-bottom: 4px double var(--rule); font: 600 1rem/1.2 var(--ui); }

.columns { display: grid; grid-template-columns: minmax(0, 1fr); }
section { padding: 20px 0; border-bottom: 1px solid var(--rule); min-width: 0; &:last-child { border-bottom: 0; padding-bottom: 0; } }
.head { font-size: 2rem; }
.brief .head { font-size: 1.625rem; }
.lead .head { font-size: clamp(2.75rem, 11cqi, 6.75rem); font-weight: 900; line-height: .88; }
.deck { font: 600 1.25rem/1.25 var(--prose); margin-top: 10px; }
.by { display: flex; justify-content: space-between; gap: 12px; margin: 10px 0; color: var(--soft); font: 600 1rem/1.2 var(--ui); }
.body { font: 400 1.0625rem/1.5 var(--prose); hyphens: auto; p + p { text-indent: 1.2em; } }

/* A press photograph: no colour, hard contrast, a screen of dots. */
.shot { position: relative; margin: 4px 0 14px; aspect-ratio: 800 / 340; overflow: hidden; :deep(svg) { filter: grayscale(1) contrast(1.35) brightness(1.15); }
  &::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle, #0d1c24 28%, transparent 32%) 0 0 / 4px 4px, radial-gradient(circle, #0d1c24 28%, transparent 32%) 2px 2px / 4px 4px; opacity: .3; mix-blend-mode: multiply; }
}
.note { margin-top: 14px; padding-left: 14px; border-left: 3px solid var(--red); color: var(--red); font: italic 600 1.125rem/1.35 var(--prose); transform: rotate(-.6deg); transform-origin: left; }

@container (min-width: 720px) {
  .columns:not(.solo) { grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 32px; align-items: start; }
  .columns:not(.solo) .lead { grid-column: 1 / -1; }
  .lead .body { columns: 3; column-gap: 32px; column-rule: 1px solid var(--rule); }
  .lead .shot { aspect-ratio: 800 / 290; margin-bottom: 18px; }
  .columns:not(.solo) section:not(.lead) { border-bottom: 0; border-right: 1px solid var(--rule); padding-right: 32px; margin-right: -32px; padding-left: 0; &:last-child { border-right: 0; } }
}
@container (max-width: 559px) { header { grid-template-columns: 1fr 1fr; } .mast { grid-column: 1 / -1; grid-row: 1; padding-bottom: 8px; } .line time { order: -1; width: 100%; } .story .head { font-size: 1.75rem; } }
</style>
