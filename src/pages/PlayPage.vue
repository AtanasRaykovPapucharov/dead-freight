<template>
  <q-page v-if="game.s" class="play" :data-view="view">
    <h1 v-if="view !== 'story'" class="sr">{{ t(`nav.${view}`) }}</h1>
    <aside class="side">
      <div class="tabs" role="tablist">
        <button v-for="n in SIDE" :key="n.id" type="button" role="tab" :aria-selected="side === n.id" @click="show(n.id)">
          {{ t(`nav.${n.id}`) }}<i v-if="game.unread[n.id]" class="dot" />
        </button>
      </div>
      <div ref="pane" class="pane" :class="{ scroll: side !== 'map' }" :tabindex="side === 'map' || narrow ? null : 0" role="region" :aria-label="t(`nav.${side}`)">
        <MapPanel v-if="side === 'map'" @pick="pick" />
        <NotesPanel v-else-if="side === 'notes'" />
        <PaperPanel v-else-if="side === 'paper'" />
        <HeroPanel v-else />
      </div>
    </aside>

    <div class="read">
      <header class="bar">
        <button type="button" class="vitals" :aria-label="t('nav.hero')" @click="show('hero')">
          <span v-for="v in vitals" :key="v.k" :class="v.tone" :title="t(`stat.${v.k}`)"><q-icon :name="v.icon" size="21px" />{{ v.n }}<span class="sr">{{ t(`stat.${v.k}`) }}</span></span>
        </button>
        <q-btn flat class="icon-btn" :icon="symOutlinedSettings" :aria-label="t('common.settings')" @click="settingsOpen = true" />
      </header>

      <button v-if="narrow" type="button" class="strip" :aria-label="`${t('play.onMap')}: ${t(`place.${game.s.loc}`)}`" @click="show('map')">
        <CityMap :loc="game.s.loc" :route="game.s.route" :mate="game.s.away" :zoom="4" :inset="60" />
        <span class="cap"><b>{{ t(`place.${game.s.loc}`) }}</b>{{ clock(game.s.time) }}</span>
      </button>

      <StoryView class="text" @pick="pick" @notes="show('notes')" />
    </div>

    <nav v-if="narrow" class="bottom">
      <button v-for="n in ALL" :key="n.id" type="button" :aria-current="view === n.id ? 'page' : null" @click="show(n.id)">
        <q-icon :name="n.icon" size="26px" />{{ t(`nav.${n.id}`) }}<i v-if="game.unread[n.id]" class="dot" />
      </button>
    </nav>

    <DiceDialog :choice="pending" :text="pending ? choiceText(game.s.scene, pending.index) : ''" @done="settle" @cancel="pending = null" />
    <SettingsDialog v-model="settingsOpen" />
  </q-page>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import {
  symOutlinedCasino, symOutlinedFavorite, symOutlinedFingerprint, symOutlinedLocalFireDepartment, symOutlinedMap, symOutlinedMenuBook, symOutlinedNewspaper, symOutlinedPayments, symOutlinedPerson, symOutlinedSettings
} from '@quasar/extras/material-symbols-outlined'
import CityMap from '@/components/CityMap.vue'
import DiceDialog from '@/components/DiceDialog.vue'
import HeroPanel from '@/components/HeroPanel.vue'
import MapPanel from '@/components/MapPanel.vue'
import NotesPanel from '@/components/NotesPanel.vue'
import PaperPanel from '@/components/PaperPanel.vue'
import SettingsDialog from '@/components/SettingsDialog.vue'
import StoryView from '@/components/StoryView.vue'
import { useFormat } from '@/composables/useFormat'
import { useStory } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'

const ALL = [
  { id: 'story', icon: symOutlinedMenuBook }, { id: 'map', icon: symOutlinedMap }, { id: 'notes', icon: symOutlinedFingerprint }, { id: 'paper', icon: symOutlinedNewspaper }, { id: 'hero', icon: symOutlinedPerson }
]
const SIDE = ALL.slice(1)

const { t } = useI18n()
const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const game = useGameStore()
const { choiceText } = useStory()
const { clock } = useFormat()

const narrow = computed(() => $q.screen.lt.md)
// The one visible page on a phone. It lives in the address, so the phone's Back button returns to the story.
const view = computed(() => (narrow.value && SIDE.some((n) => n.id === route.query.view) ? route.query.view : 'story'))
const pane = ref(null)
const side = ref('map') // the left panel on a wide screen
const pending = ref(null)
const settingsOpen = ref(false)

const vitals = computed(() => [
  { k: 'hp', icon: symOutlinedFavorite, n: game.s.hp, tone: game.s.hp <= 3 ? 'low' : '' },
  { k: 'luck', icon: symOutlinedCasino, n: game.s.luck },
  { k: 'heat', icon: symOutlinedLocalFireDepartment, n: game.s.heat, tone: game.s.heat >= 6 ? 'low' : '' },
  { k: 'money', icon: symOutlinedPayments, n: game.s.money }
])

let storyScroll = 0
function show (id) {
  if (!narrow.value) {
    side.value = id
    if (id in game.unread) game.unread[id] = false
    nextTick(() => { if (pane.value) pane.value.scrollTop = 0 })
  } else if (id !== view.value) {
    if (view.value === 'story') storyScroll = window.scrollY
    if (id === 'story') toStory()
    else router[view.value === 'story' ? 'push' : 'replace']({ query: { view: id } })
  }
}
const toStory = () => (window.history.state?.back === '/play' ? router.back() : router.replace({ query: {} }))
watch(view, async (id) => {
  if (id !== 'story') side.value = id
  if (id in game.unread) game.unread[id] = false
  await nextTick()
  window.scrollTo(0, id === 'story' ? storyScroll : 0)
}, { immediate: true })

function pick (choice) {
  if (choice.check) { pending.value = choice; return }
  settle(choice)
}
function settle (choice, result) {
  pending.value = null
  storyScroll = 0
  if (view.value !== 'story') toStory()
  if (!narrow.value) side.value = 'map'
  game.choose(choice, result)
}

function onKey (e) {
  if (pending.value || settingsOpen.value || e.ctrlKey || e.metaKey || e.altKey) return
  const c = game.choices[+e.key - 1]
  if (c && view.value === 'story') pick(c)
}
onMounted(() => {
  if (!game.s) return router.replace('/')
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped lang="scss">
.play { display: grid; grid-template-columns: minmax(400px, 44%) 1fr; }
.side { position: sticky; top: 0; height: 100vh; display: grid; grid-template-rows: auto 1fr; border-right: 1px solid var(--line); }
.tabs { position: relative; z-index: 2; display: flex; background: var(--page); border-bottom: 1px solid var(--line);
  button { position: relative; flex: 1; min-height: 60px; background: none; border: 0; color: var(--muted); font: 700 1.125rem var(--ui); cursor: pointer; }
  button:hover { color: var(--text); }
  [aria-selected='true'] { color: var(--text); box-shadow: inset 0 -6px 0 var(--taxi); }
}
.dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: var(--trail); margin-left: 7px; vertical-align: 2px; }
.pane { min-height: 0; &.scroll { overflow-y: auto; overscroll-behavior: contain; scrollbar-gutter: stable; position: relative; z-index: 2; } }
.read { min-width: 0; }
.bar { position: sticky; top: 0; z-index: 5; min-height: 61px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 20px 6px clamp(20px, 5vw, 72px); background: var(--page); border-bottom: 1px solid var(--line); }
.vitals { display: flex; gap: 20px; background: none; border: 0; color: var(--text); cursor: pointer; font: 700 1.1875rem/1 var(--ui); padding: 10px 0; min-height: 44px; font-variant-numeric: tabular-nums;
  > span { display: inline-flex; gap: 6px; align-items: center; } .low { color: var(--alarm); }
}
.text { position: relative; z-index: 2; padding: 48px clamp(20px, 5vw, 72px) 96px; box-sizing: content-box; }

@media (max-width: 1023px) {
  .play { display: block; padding-bottom: calc(64px + env(safe-area-inset-bottom)); }
  .side { display: none; position: static; height: auto; border: 0; }
  .tabs { display: none; }
  .play:not([data-view='story']) { .side { display: block; } .read { display: none; } }
  .play[data-view='map'] .pane { height: calc(100dvh - 64px - env(safe-area-inset-bottom)); }
  .pane.scroll { overflow: visible; }
  .bar { padding: 2px 8px 2px 20px; min-height: 52px; }
  .strip { position: relative; display: block; width: 100%; height: 30vh; min-height: 200px; padding: 0; border: 0; color: var(--text); background: none; text-align: left; cursor: pointer; }
  .cap { position: absolute; z-index: 2; inset: auto 0 0; padding: 40px 20px 10px; background: linear-gradient(to top, var(--page) 30%, transparent); font: 600 1.0625rem/1.2 var(--ui); b { display: block; font: 850 2.5rem/.95 var(--display); } }
  .text { padding: 22px 20px 40px; margin: 0 auto; box-sizing: border-box; }
  .bottom { position: fixed; z-index: 6; inset: auto 0 0; display: flex; background: var(--page); border-top: 1px solid var(--line); padding-bottom: env(safe-area-inset-bottom);
    button { position: relative; flex: 1; min-height: 64px; display: grid; justify-items: center; align-content: center; gap: 2px; background: none; border: 0; color: var(--muted); font: 600 .9375rem/1 var(--ui); cursor: pointer; }
    [aria-current='page'] { color: var(--text); box-shadow: inset 0 5px 0 var(--taxi); }
    .dot { position: absolute; top: 9px; left: calc(50% + 9px); }
  }
}
/* A phone lying on its side: the story gets the room, the map keeps a strip. */
@media (max-width: 1023px) and (max-height: 480px) {
  .play { padding-bottom: calc(46px + env(safe-area-inset-bottom)); }
  .play[data-view='map'] .pane { height: calc(100dvh - 46px - env(safe-area-inset-bottom)); }
  .bar { min-height: 46px; }
  .strip { height: 84px; min-height: 0; }
  .cap { padding: 20px 20px 6px; display: flex; gap: 14px; align-items: baseline; b { font-size: 1.75rem; } }
  .bottom button { min-height: 46px; grid-auto-flow: column; gap: 8px; align-items: center; justify-content: center; .dot { position: static; margin: 0; } }
}
</style>
