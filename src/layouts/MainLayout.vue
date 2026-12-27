<template>
  <q-layout view="hHh lpR fFf">
    <HubBack float right />
    <WeatherLayer :mood="mood" :skyline="['hero', 'endings', 'paths', 'paper'].includes(route.name)" />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import HubBack from '../components/HubBack.vue'
import { computed, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import WeatherLayer from '@/components/WeatherLayer.vue'
import { useSettingsStore } from '@/stores/settings'
import { useGameStore } from '@/stores/game'
import { useSound } from '@/composables/useSound'

const $q = useQuasar()
const { t } = useI18n()
const route = useRoute()
const settings = useSettingsStore()
const game = useGameStore()
const sound = useSound()

settings.applyTheme()
sound.install()

const mood = computed(() => (route.name === 'play' && game.scene?.mood) || 'rain')
watch(() => (route.name === 'play' && game.s?.loc) || 'office', sound.setPlace, { immediate: true })

// A new version was downloaded in the background.
window.addEventListener('df:update', (e) => $q.notify({
  message: t('settings.update'), color: 'secondary', timeout: 0, actions: [{ label: t('settings.reload'), color: 'primary', noCaps: true, handler: e.detail }]
}))
</script>
