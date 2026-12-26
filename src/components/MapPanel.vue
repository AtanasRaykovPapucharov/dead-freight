<template>
  <section class="panel">
    <CityMap
      ref="map" interactive :loc="game.s.loc" :route="game.s.route" :leads="leadIds" :selected="picked" :mate="game.s.away"
      :zoom="4.4" :inset="$q.screen.lt.md ? 150 : 180" @pick="(id) => (picked = id === picked ? null : id)"
    />
    <div class="tools">
      <q-btn unelevated :icon="symOutlinedAdd" :aria-label="t('map.zoomIn')" @click="map.zoomBy(1.5)" />
      <q-btn unelevated :icon="symOutlinedRemove" :aria-label="t('map.zoomOut')" @click="map.zoomBy(1 / 1.5)" />
      <q-btn unelevated :icon="symOutlinedMyLocation" :aria-label="t('map.center')" @click="map.center()" />
    </div>
    <div v-if="lead" class="where lead">
      <h2>{{ t(`place.${picked}`) }}</h2>
      <p>{{ choiceText(game.s.scene, lead.index) }}</p>
      <q-btn unelevated no-caps class="main-btn" :label="t('map.go')" @click="travel" />
    </div>
    <div v-else class="where">
      <h2>{{ t(`place.${game.s.loc}`) }}</h2>
      <p>{{ t(`placeText.${game.s.loc}`) }}</p>
      <p class="clock">{{ clock(game.s.time) }}</p>
      <p v-if="game.s.away" class="mate"><span><PortraitBust who="partner" /></span>{{ hero.pfirst }}: {{ t(`place.${game.s.away}`) }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { symOutlinedAdd, symOutlinedMyLocation, symOutlinedRemove } from '@quasar/extras/material-symbols-outlined'
import CityMap from './CityMap.vue'
import PortraitBust from './PortraitBust.vue'
import { useGameStore } from '@/stores/game'
import { useFormat } from '@/composables/useFormat'
import { useStory } from '@/composables/useStory'

const emit = defineEmits(['pick'])
const { t } = useI18n()
const game = useGameStore()
const { choiceText, hero } = useStory()
const { clock } = useFormat()
const map = ref(null)
const picked = ref(null)
const leadIds = computed(() => game.leads.map((c) => c.lead))
const lead = computed(() => game.leads.find((c) => c.lead === picked.value))
function travel () {
  const c = lead.value
  picked.value = null
  emit('pick', c)
}
watch(() => game.s.scene, () => { picked.value = null })
</script>

<style scoped lang="scss">
.panel { position: relative; height: 100%; }
.where { position: absolute; z-index: 2; left: 0; bottom: 0; right: 0; padding: 72px 28px 26px; pointer-events: none; background: linear-gradient(to top, var(--page) 35%, transparent);
  h2 { font-size: clamp(2.75rem, 5vw, 4.5rem); font-weight: 850; margin-bottom: 6px; }
  p { max-width: 34rem; font-size: 1.125rem; }
  .clock { color: var(--muted); }
  .mate { display: flex; align-items: center; gap: 10px; margin-top: 10px; font-weight: 600; span { width: 34px; height: 34px; } }
  &.lead { pointer-events: auto; padding-top: 24px; background: var(--page); .main-btn { margin-top: 16px; } }
}
.tools { position: absolute; z-index: 2; right: 14px; top: 14px; display: grid; gap: 6px; .q-btn { background: var(--page); color: var(--text); width: 44px; height: 44px; min-height: 44px; } }
@media (max-width: 1023px) { .where { padding: 60px 20px 18px; } }
</style>
