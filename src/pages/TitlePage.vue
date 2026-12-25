<template>
  <q-page class="title">
    <div class="scene">
      <CoverArt class="art" />
      <div class="words">
        <h1>{{ t('app.title') }}</h1>
        <p class="line">{{ t('app.line') }}</p>
        <p v-if="!game.active || $q.screen.gt.xs" class="lead">{{ t('title.lead') }}</p>
        <div class="acts">
          <q-btn v-if="game.active" unelevated no-caps class="main-btn" :label="t('title.continue')" to="/play" />
          <q-btn :unelevated="!game.active" :flat="game.active" no-caps :class="game.active ? 'quiet-btn' : 'main-btn'" :label="t('title.start')" @click="begin" />
        </div>
      </div>
    </div>

    <footer>
      <q-btn flat no-caps class="small" to="/endings">{{ t('title.endings') }} {{ library.endings.length }}/{{ ENDINGS.length }}</q-btn>
      <div>
        <q-btn flat no-caps class="small" :label="settings.locale === 'bg' ? 'English' : 'Български'" @click="settings.changeLocale(settings.locale === 'bg' ? 'en' : 'bg')" />
        <q-btn flat class="small" :icon="settings.dark ? symOutlinedLightMode : symOutlinedDarkMode" :aria-label="t(settings.dark ? 'settings.light' : 'settings.dark')" @click="settings.setDark(!settings.dark)" />
        <q-btn flat class="small" :icon="settings.sound ? symOutlinedVolumeUp : symOutlinedVolumeOff" :aria-label="t('settings.sound')" :aria-pressed="settings.sound" @click="settings.sound = !settings.sound" />
        <q-btn flat class="small" :icon="symOutlinedSettings" :aria-label="t('common.settings')" @click="open = true" />
      </div>
    </footer>

    <SettingsDialog v-model="open" />
    <q-dialog v-model="warn">
      <div class="sheet warn">
        <p>{{ t('title.overwrite') }}</p>
        <q-btn unelevated no-caps class="main-btn" :label="t('title.overwriteYes')" to="/hero" />
        <q-btn v-close-popup flat no-caps class="quiet-btn" :label="t('common.cancel')" />
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { symOutlinedDarkMode, symOutlinedLightMode, symOutlinedSettings, symOutlinedVolumeOff, symOutlinedVolumeUp } from '@quasar/extras/material-symbols-outlined'
import CoverArt from '@/components/CoverArt.vue'
import SettingsDialog from '@/components/SettingsDialog.vue'
import { useGameStore } from '@/stores/game'
import { useLibraryStore } from '@/stores/library'
import { useSettingsStore } from '@/stores/settings'
import { ENDINGS } from '@/story/scenes'

const { t } = useI18n()
const router = useRouter()
const game = useGameStore()
const library = useLibraryStore()
const settings = useSettingsStore()
const open = ref(false)
const warn = ref(false)
// Fetch the next screens while the cover is being admired.
onMounted(() => setTimeout(() => { import('@/pages/HeroPage.vue'); import('@/pages/PlayPage.vue') }, 1200))
const begin = () => (game.active ? (warn.value = true) : router.push('/hero'))
</script>

<style scoped lang="scss">
.title { height: 100dvh; min-height: 600px !important; overflow: hidden; display: flex; flex-direction: column; }
.scene { position: relative; flex: 1; min-height: 0; }
.art { position: absolute; inset: 0; }
.words { position: relative; z-index: 2; padding: clamp(24px, 5vh, 64px) clamp(20px, 5vw, 80px); max-width: 860px; }
h1 { font-size: clamp(5.5rem, min(14.5vw, 25vh), 13rem); font-weight: 900; line-height: .78; text-transform: uppercase; max-width: 5ch; margin-left: -.03em; }
.line { margin-top: 1.4rem; font-weight: 700; font-size: 1.25rem; line-height: 1.25; max-width: 22rem; }
.lead { margin-top: .7rem; font: 500 1.125rem/1.45 var(--prose); max-width: 25rem; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 1.5rem; .quiet-btn { background: var(--page) !important; } }
footer { position: relative; z-index: 2; display: flex; justify-content: space-between; padding: 8px clamp(8px, 4vw, 68px) 12px; background: #060f14; color: #dfe7e4; }
.small { min-height: 44px; min-width: 44px; font-size: 1.0625rem; font-weight: 600; padding: 4px 12px; &:hover { color: var(--taxi); } }
.warn { width: min(420px, 92vw); padding: 24px; display: grid; gap: 12px; font-size: 1.125rem; line-height: 1.45; }
@media (max-width: 599px) {
  footer { padding-inline: 8px; > div { white-space: nowrap; } }
  .small { padding-inline: 8px; }
  .words { padding-top: 22px; }
  h1 { font-size: min(33vw, 21vh); }
  .line { margin-top: 1rem; font-size: 1.125rem; max-width: 15rem; }
  .lead { font-size: 1.0625rem; max-width: 17rem; line-height: 1.35; }
}
</style>
