<template>
  <canvas v-if="settings.atmosphere" ref="canvas" class="weather" aria-hidden="true" />
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'

const props = defineProps({
  mood: { type: String, default: 'rain' },
  skyline: Boolean
})
const settings = useSettingsStore()
const canvas = ref(null)
let layer = null

async function open () {
  if (!settings.atmosphere || layer) return
  try {
    const { Atmosphere } = await import('@/three/atmosphere')
    await nextTick()
    if (!canvas.value) return
    layer = new Atmosphere(canvas.value, {
      dark: settings.dark,
      mood: props.mood,
      skyline: props.skyline,
      still: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    })
  } catch { layer = null /* no WebGL: the game reads just as well without weather */ }
}
function close () {
  layer?.dispose()
  layer = null
}

// The page comes first, the weather when the browser has a free moment.
onMounted(() => (window.requestIdleCallback ? requestIdleCallback(open, { timeout: 1500 }) : setTimeout(open, 300)))
onBeforeUnmount(close)
watch(() => settings.atmosphere, (on) => (on ? nextTick(open) : close()))
watch(() => settings.dark, (dark) => layer?.setDark(dark))
watch(() => props.mood, (m) => layer?.setMood(m))
watch(() => props.skyline, (v) => layer?.setSkyline(v))
</script>

<style scoped>
.weather { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }
</style>
