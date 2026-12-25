<template>
  <q-page class="paths">
    <q-btn flat no-caps class="back" :to="game.s ? '/play' : '/'" :icon="symOutlinedArrowBack" :label="t('common.back')" />
    <h1>{{ t('paths.title') }}</h1>
    <p v-if="!game.s" class="intro">{{ t('paths.none') }}</p>
    <template v-else>
      <p class="intro">{{ t('paths.seen', count) }} {{ t('paths.intro') }}</p>
      <ul class="key">
        <li><i class="now" />{{ t('paths.now') }}</li><li><i class="before" />{{ t('paths.before') }}</li><li><i />{{ t('paths.never') }}</li>
      </ul>

      <section v-for="c in list" :key="c.act">
        <h2>{{ t(`act.${c.act}`) }}</h2>
        <div class="trees">
          <figure v-for="tr in c.trees" :key="tr.root" :style="{ width: `${Math.max(tr.width, 132)}px` }">
            <figcaption>{{ tr.lead ? t(`place.${tr.lead}`) : name(tr.root) }}</figcaption>
            <svg :viewBox="`${-tr.width / 2} -16 ${tr.width} ${tr.height}`" :width="tr.width" :height="tr.height">
              <path v-for="([a, b], i) in tr.links" :key="i" :d="curve(tr.at[a], tr.at[b])" :class="{ now: walked(a, b), before: seen(a) && seen(b) }" />
              <g
                v-for="n in tr.nodes" :key="n.id" :transform="`translate(${n.x} ${n.y})`" class="node" :class="{ now: now(n.id), before: seen(n.id), on: n.id === picked, end: ends(n.id) }"
                role="button" tabindex="0" :aria-label="name(n.id)" @click="picked = n.id" @keydown.enter="picked = n.id" @keydown.space.prevent="picked = n.id"
              >
                <circle r="19" class="reach" /><rect v-if="ends(n.id)" x="-9" y="-9" width="18" height="18" /><circle v-else r="9" />
              </g>
            </svg>
          </figure>
        </div>
      </section>

      <section class="turns">
        <h2>{{ t('paths.turns') }}</h2>
        <p class="intro">{{ t('paths.turnsText') }}</p>
        <ol>
          <li v-for="(e, i) in turns" :key="i">
            <h3>{{ titleOf(e.scene) }}</h3>
            <p class="chose"><q-icon :name="symOutlinedCheck" size="20px" />{{ e.text }}</p>
            <p v-for="o in e.others" :key="o.index" class="other">{{ o.text }} <em>{{ t(o.tried ? 'paths.tried' : 'paths.untried') }}</em></p>
            <p v-if="e.hidden" class="other"><em>{{ t('paths.hidden', e.hidden) }}</em></p>
          </li>
        </ol>
      </section>

      <p v-if="picked" class="status" role="status"><strong>{{ name(picked) }}</strong>{{ t(now(picked) ? 'paths.now' : seen(picked) ? 'paths.before' : 'paths.never') }}</p>
    </template>
  </q-page>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { symOutlinedArrowBack, symOutlinedCheck } from '@quasar/extras/material-symbols-outlined'
import { useStory } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'
import { useLibraryStore } from '@/stores/library'
import { chapters } from '@/story/paths'
import { scenes } from '@/story/scenes'
import { test } from '@/story/engine'

const { t } = useI18n()
const game = useGameStore()
const library = useLibraryStore()
const { titleOf, choiceText } = useStory()
const picked = ref(null)

const list = computed(() => (game.s ? chapters(game.caseNo, game.s.trade) : []))
const now = (id) => !!game.s.visits[id]
const seen = (id) => now(id) || !!library.seen[id]
const ends = (id) => !!scenes[id].ending
const name = (id) => (seen(id) ? titleOf(id) : t('paths.unknown'))
const steps = computed(() => {
  const order = [...game.s.log.map((e) => e.scene), game.s.scene]
  return new Set(order.slice(1).map((id, i) => `${order[i]}>${id}`))
})
const walked = (a, b) => steps.value.has(`${a}>${b}`)
const curve = (a, b) => `M${a.x} ${a.y}C${a.x} ${a.y + 24} ${b.x} ${b.y - 24} ${b.x} ${b.y}`
const count = computed(() => {
  const ids = new Set(list.value.flatMap((c) => c.trees.flatMap((tr) => tr.nodes.map((n) => n.id))))
  return { n: [...ids].filter(seen).length, total: ids.size }
})

/** Every place with a real choice, the road taken and the roads left. */
const turns = computed(() => game.s.log
  .filter((e) => e.index >= 0 && !scenes[e.scene].hub && scenes[e.scene].choices.length > 1)
  .map((e) => {
    const rest = scenes[e.scene].choices.map((c, index) => ({ ...c, index })).filter((c) => c.index !== e.index)
    const open = rest.filter((c) => (e.open ? e.open.includes(c.index) : test(game.s, c.if)) || library.taken[`${e.scene}:${c.index}`])
    return {
      scene: e.scene,
      text: choiceText(e.scene, e.index),
      others: open.map((c) => ({ index: c.index, text: choiceText(e.scene, c.index), tried: !!library.taken[`${e.scene}:${c.index}`] })).filter((c) => c.text),
      hidden: rest.length - open.length
    }
  }))
</script>

<style scoped lang="scss">
.paths { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; padding: 16px clamp(20px, 4vw, 48px) 110px; }
.back { margin-left: -14px; min-height: 44px; color: var(--muted); }
h1 { font-size: clamp(3.5rem, 9vw, 6.5rem); font-weight: 900; margin: 8px 0 14px; }
h2 { font-size: 2.5rem; margin: 44px 0 18px; }
.intro { font: 500 1.1875rem/1.5 var(--prose); max-width: 42rem; }
.key { display: flex; flex-wrap: wrap; gap: 8px 24px; margin-top: 18px; font-weight: 600; li { display: flex; align-items: center; gap: 9px; } i { width: 18px; height: 18px; border-radius: 50%; border: 2px dashed var(--muted); } .before { border: 0; background: var(--muted); } .now { border: 0; background: var(--trail); } }
.trees { display: flex; flex-wrap: wrap; gap: 28px 26px; align-items: flex-start; }
figure { margin: 0; max-width: 100%; }
figcaption { font: 700 1.0625rem/1.15 var(--ui); margin-bottom: 12px; min-height: 2.3em; display: flex; align-items: flex-end; }
svg { display: block; max-width: 100%; height: auto; overflow: visible; }
path { fill: none; stroke: var(--line); stroke-width: 2; &.before { stroke: var(--muted); } &.now { stroke: var(--trail); stroke-width: 4; } }
.node { cursor: pointer; outline: none; .reach { fill: transparent; stroke: none; } circle:not(.reach), rect { fill: var(--page); stroke: var(--muted); stroke-width: 2; stroke-dasharray: 3 3; }
  &.before circle:not(.reach), &.before rect { fill: var(--muted); stroke-dasharray: none; } &.now circle:not(.reach), &.now rect { fill: var(--trail); stroke: var(--trail); }
  &.on circle:not(.reach), &.on rect, &:focus-visible circle:not(.reach), &:focus-visible rect { stroke: var(--taxi); stroke-width: 5; stroke-dasharray: none; }
}
.turns { max-width: 44rem; ol { margin-top: 18px; } li { padding: 16px 0; border-top: 1px solid var(--line); line-height: 1.4; } h3 { margin-bottom: 8px; } p { margin-top: 5px; } .intro { margin: 0; } }
.chose { font-weight: 650; display: flex; gap: 8px; align-items: flex-start; .q-icon { color: var(--mark); margin-top: 1px; } }
.other { color: var(--muted); padding-left: 28px; em { font-style: normal; color: var(--mark); white-space: nowrap; } }
.status { position: fixed; z-index: 5; inset: auto 0 0; padding: 14px clamp(20px, 4vw, 48px) calc(14px + env(safe-area-inset-bottom)); background: var(--surface); border-top: 6px solid var(--taxi); display: flex; flex-wrap: wrap; gap: 2px 16px; align-items: baseline; strong { font: 800 1.625rem/1 var(--display); } }
</style>
