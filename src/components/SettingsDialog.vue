<template>
  <q-dialog v-model="open" position="right" full-height :aria-label="t('common.settings')">
    <div class="sheet box">
      <header>
        <h2>{{ t('common.settings') }}</h2>
        <q-btn v-close-popup flat class="icon-btn" :icon="symOutlinedClose" :aria-label="t('common.close')" />
      </header>

      <h3>{{ t('settings.language') }}</h3>
      <div class="pick"><button v-for="l in [['bg', 'Български'], ['en', 'English']]" :key="l[0]" type="button" :lang="l[0]" :aria-pressed="settings.locale === l[0]" @click="settings.changeLocale(l[0])">{{ l[1] }}</button></div>

      <h3>{{ t('settings.theme') }}</h3>
      <div class="pick">
        <button type="button" :aria-pressed="settings.dark" @click="settings.setDark(true)"><q-icon :name="symOutlinedDarkMode" /> {{ t('settings.dark') }}</button>
        <button type="button" :aria-pressed="!settings.dark" @click="settings.setDark(false)"><q-icon :name="symOutlinedLightMode" /> {{ t('settings.light') }}</button>
      </div>

      <h3>{{ t('settings.text') }}</h3>
      <div class="pick"><button v-for="(s, i) in tm('settings.textSizes')" :key="i" type="button" :aria-pressed="settings.textSize === i" @click="settings.textSize = i">{{ s }}</button></div>

      <template v-if="game.active">
        <h3>{{ t('level.title') }}</h3>
        <div class="pick"><button v-for="l in Object.keys(LEVELS)" :key="l" type="button" :aria-pressed="game.s.level === l" @click="game.s.level = l">{{ t(`level.${l}`) }}</button></div>
        <p class="muted small">{{ t(`level.${game.s.level}Text`) }}</p>
      </template>

      <label class="switch"><span><strong>{{ t('settings.atmosphere') }}</strong><small class="muted">{{ t('settings.atmosphereText') }}</small></span><q-toggle v-model="settings.atmosphere" color="primary" keep-color :aria-label="t('settings.atmosphere')" /></label>
      <label class="switch"><span><strong>{{ t('settings.sound') }}</strong><small class="muted">{{ t('settings.soundText') }}</small></span><q-toggle v-model="settings.sound" color="primary" keep-color :aria-label="t('settings.sound')" /></label>

      <label class="switch"><span><strong>{{ t('settings.music') }}</strong><small class="muted">{{ t('settings.musicText') }}</small></span><q-toggle v-model="settings.music" color="primary" keep-color :aria-label="t('settings.music')" /></label>
      <div v-if="settings.sound || settings.music" class="volume"><span>{{ t('settings.volume') }}</span><q-slider v-model="settings.volume" :min="0" :max="100" color="primary" :aria-label="t('settings.volume')" /></div>
      <label v-if="voice.supported" class="switch"><span><strong>{{ t('settings.voice') }}</strong><small class="muted">{{ t(voice.voice.value ? 'settings.voiceText' : 'voice.none') }}</small></span><q-toggle v-model="settings.voice" color="primary" keep-color :disable="!voice.voice.value" :aria-label="t('settings.voice')" /></label>

      <template v-if="way">
        <h3>{{ t('settings.install') }}</h3>
        <p class="muted">{{ t(way === 'button' ? 'settings.installText' : 'settings.installApple') }}</p>
        <q-btn v-if="way === 'button'" unelevated no-caps class="main-btn wide" :label="t('settings.installButton')" @click="install" />
      </template>

      <h3>{{ t('settings.saves') }}</h3>
      <p class="muted">{{ t('settings.autosave') }}</p>
      <ul>
        <li v-for="(slot, i) in library.slots" :key="i">
          <div><strong>{{ t('settings.slot', { n: i + 1 }) }}</strong><span class="muted">{{ describe(slot) }}</span></div>
          <q-btn v-if="game.active" flat no-caps class="quiet-btn" :label="t('settings.save')" @click="save(i)" />
          <q-btn v-if="slot" flat no-caps class="quiet-btn" :label="t('settings.load')" @click="load(i)" />
        </li>
      </ul>

      <q-btn v-if="settings.tips.length" flat no-caps class="quiet-btn quit" :label="t('tips.again')" @click="again" />
      <q-btn v-if="route.name !== 'title'" v-close-popup flat no-caps class="quiet-btn quit" :label="t('settings.quit')" to="/" />
    </div>
  </q-dialog>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { symOutlinedClose, symOutlinedDarkMode, symOutlinedLightMode } from '@quasar/extras/material-symbols-outlined'
import { useInstall } from '@/composables/useInstall'
import { useVoice } from '@/composables/useVoice'
import { useSettingsStore } from '@/stores/settings'
import { useLibraryStore } from '@/stores/library'
import { useGameStore } from '@/stores/game'
import { LEVELS } from '@/story/data'
import { useFormat } from '@/composables/useFormat'
import { useHeroName } from '@/composables/useStory'

const open = defineModel({ type: Boolean })
const { t, tm } = useI18n()
const $q = useQuasar()
const route = useRoute()
const router = useRouter()
const settings = useSettingsStore()
const voice = useVoice()
const { way, install } = useInstall()
const library = useLibraryStore()
const game = useGameStore()
const nameOf = useHeroName()
const { clock } = useFormat()

const describe = (slot) => (slot ? `${nameOf(slot.game.s).last}. ${clock(slot.game.s.time)}. ${t(`place.${slot.game.s.loc}`)}` : t('settings.emptySlot'))
function again () {
  settings.tips = []
  $q.notify({ message: t('tips.shown'), color: 'secondary', timeout: 1400 })
}
function save (i) {
  library.write(i, { s: game.s, checkpoint: game.checkpoint })
  $q.notify({ message: t('settings.saved'), color: 'secondary', timeout: 1400 })
}
function load (i) {
  game.load(library.slots[i].game)
  open.value = false
  router.push('/play')
  $q.notify({ message: t('settings.loaded'), color: 'secondary', timeout: 1400 })
}
</script>

<style scoped lang="scss">
.box { width: min(430px, 100vw); padding: 22px 24px 32px; overflow-y: auto; overscroll-behavior: contain; }
header { display: flex; justify-content: space-between; align-items: center; h2 { font-size: 2.5rem; } }
h3 { margin: 26px 0 10px; }
.pick { display: flex; border: 1px solid var(--line);
  button { flex: 1; min-height: 48px; background: none; border: 0; color: var(--text); font: 600 1.0625rem var(--ui); cursor: pointer; }
  button + button { border-left: 1px solid var(--line); }
  [aria-pressed='true'] { background: var(--taxi); color: var(--taxi-ink); }
}
.switch { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: 22px; line-height: 1.3; cursor: pointer; strong, small { display: block; } strong { font-size: 1.125rem; } small { font-size: 1rem; } }
li { display: flex; gap: 8px; align-items: center; padding: 12px 0; border-top: 1px solid var(--line); line-height: 1.3; div { flex: 1; } strong, span { display: block; } }
ul { margin-top: 12px; }
ul { margin-bottom: 8px; }
.volume { display: grid; grid-template-columns: auto 1fr; gap: 18px; align-items: center; margin-top: 10px; }
.small { margin-top: 8px; line-height: 1.35; }
.wide { width: 100%; margin-top: 12px; }
.quit { width: 100%; margin-top: 20px; }
</style>
