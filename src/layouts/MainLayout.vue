<template>
  <q-layout view="hHh lpR fFf">
    <WeatherLayer :mood="mood" :skyline="route.name === 'hero' || route.name === 'endings'" />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import WeatherLayer from '@/components/WeatherLayer.vue'
import { useSettingsStore } from '@/stores/settings'
import { useGameStore } from '@/stores/game'
import { useSound } from '@/composables/useSound'

const route = useRoute()
const settings = useSettingsStore()
const game = useGameStore()
const sound = useSound()

settings.applyTheme()
sound.install()

const mood = computed(() => (route.name === 'play' && game.scene?.mood) || 'rain')
watch(mood, sound.setMood, { immediate: true })
</script>
