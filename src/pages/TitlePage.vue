<template>
  <q-page class="title">
    <div class="scene">
      <CoverArt class="art" />
      <div class="words">
        <BrandLogo class="logo" />
        <p class="line">{{ t('app.line') }}</p>
        <p v-if="!game.active || $q.screen.gt.xs" class="lead">{{ t('title.lead') }}</p>
        <div class="acts">
          <q-btn v-if="game.active" unelevated no-caps class="main-btn" :label="t('title.continue')" to="/play" />
          <q-btn :unelevated="!game.active" :flat="game.active" no-caps :class="game.active ? 'quiet-btn' : 'main-btn'" :label="t('title.start')" @click="begin" />
          <q-btn v-if="library.hero" flat no-caps class="quiet-btn" :label="`${t('title.second')}: ${t('endings.case2')}`" @click="secondCase" />
        </div>
      </div>
    </div>

    <footer>
      <div>
        <q-btn flat no-caps class="small" to="/endings">{{ t('title.endings') }} {{ library.endings.length }}/{{ TOTAL }}</q-btn>
        <q-btn flat class="small" to="/paper" :icon="symOutlinedNewspaper" :label="$q.screen.gt.xs ? t('nav.paper') : undefined" no-caps :aria-label="$q.screen.gt.xs ? undefined : t('paper.title')" />
      </div>
      <div>
        <q-btn flat no-caps class="small" :label="settings.locale === 'bg' ? 'English' : $q.screen.width < 420 ? 'БГ' : 'Български'" :aria-label="$q.screen.width < 420 && settings.locale === 'en' ? 'БГ, Български' : undefined" @click="settings.changeLocale(settings.locale === 'bg' ? 'en' : 'bg')" />
        <q-btn flat class="small" :icon="settings.dark ? symOutlinedLightMode : symOutlinedDarkMode" :aria-label="t(settings.dark ? 'settings.light' : 'settings.dark')" @click="settings.setDark(!settings.dark)" />
        <q-btn flat class="small" :icon="loud ? symOutlinedVolumeUp : symOutlinedVolumeOff" :aria-label="t('settings.audio')" :aria-pressed="loud" @click="settings.sound = settings.music = !loud" />
        <q-btn v-if="way" flat class="small" :icon="symOutlinedDownload" :aria-label="t('settings.install')" @click="way === 'button' ? install() : (open = true)" />
        <q-btn flat class="small" :icon="symOutlinedSettings" :aria-label="t('common.settings')" @click="open = true" />
      </div>
    </footer>

    <SettingsDialog v-model="open" />
    <q-dialog v-model="warn">
      <div class="sheet warn">
        <p>{{ t('title.overwrite') }}</p>
        <q-btn unelevated no-caps class="main-btn" :label="t('title.overwriteYes')" @click="confirm" />
        <q-btn v-close-popup flat no-caps class="quiet-btn" :label="t('common.cancel')" />
      </div>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { symOutlinedDarkMode, symOutlinedDownload, symOutlinedLightMode, symOutlinedNewspaper, symOutlinedSettings, symOutlinedVolumeOff, symOutlinedVolumeUp } from '@quasar/extras/material-symbols-outlined'
import BrandLogo from '@/components/BrandLogo.vue'
import CoverArt from '@/components/CoverArt.vue'
import SettingsDialog from '@/components/SettingsDialog.vue'
import { useInstall } from '@/composables/useInstall'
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
const TOTAL = ENDINGS[1].length + ENDINGS[2].length
const loud = computed(() => settings.sound || settings.music)
const { way, install } = useInstall()
// Fetch the next screens while the cover is being admired.
onMounted(() => setTimeout(() => { import('@/pages/HeroPage.vue'); import('@/pages/PlayPage.vue') }, 1200))
const confirm = () => { warn.value = false; go() }
// Both buttons replace the running game, so both ask first.
let go = () => {}
function ask (action) {
  go = action
  if (game.active) warn.value = true
  else action()
}
const begin = () => ask(() => router.push('/hero'))
const secondCase = () => ask(() => { game.startSecondCase(); router.push('/play') })
</script>

<style scoped lang="scss">
.title { height: 100dvh; min-height: 600px !important; overflow: hidden; display: flex; flex-direction: column; }
.scene { position: relative; flex: 1; min-height: 0; }
.art { position: absolute; inset: 0; }
.words { position: relative; z-index: 2; padding: clamp(24px, 5vh, 64px) clamp(20px, 5vw, 80px); max-width: 860px; }
.logo { font-size: clamp(4.5rem, min(9.6vw, 17vh), 9rem); }
.line { margin-top: 1.4rem; font-weight: 700; font-size: 1.25rem; line-height: 1.25; max-width: 22rem; }
.lead { margin-top: .7rem; font: 500 1.125rem/1.45 var(--prose); max-width: min(25rem, 33vw); }
.acts { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 1.5rem; max-width: 26rem; .quiet-btn { background: var(--page) !important; } }
footer { position: relative; z-index: 2; display: flex; justify-content: space-between; padding: 8px clamp(8px, 4vw, 68px) 12px; background: #060f14; color: #dfe7e4; }
.small { min-height: 44px; min-width: 44px; font-size: 1.0625rem; font-weight: 600; padding: 4px 12px; &:hover { color: var(--taxi); } }
.warn { width: min(420px, 92vw); padding: 24px; display: grid; gap: 12px; font-size: 1.125rem; line-height: 1.45; }
@media (max-width: 599px) {
  footer { padding-inline: 8px; > div { white-space: nowrap; } }
  .small { padding-inline: 8px; }
  .words { padding-top: 22px; }
  .logo { font-size: min(25vw, 16vh); }
  .line { margin-top: 1rem; font-size: 1.125rem; max-width: 15rem; }
  .lead { font-size: 1.0625rem; max-width: 17rem; line-height: 1.35; }
}
@media (max-width: 379px) { footer { padding-inline: 4px; } footer .small { padding-inline: 4px; min-width: 38px; font-size: 1rem; } }
@media (max-height: 480px) {
  .title { min-height: 320px !important; }
  .words { padding-top: 14px; }
  .logo { font-size: 4.25rem; }
  .line { margin-top: .7rem; }
  .lead { display: none; }
  .acts { margin-top: .9rem; }
}
</style>
