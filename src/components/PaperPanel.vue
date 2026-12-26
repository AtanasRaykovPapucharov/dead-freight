<template>
  <section class="panel">
    <NewspaperSheet :articles="papers" />
    <q-btn flat no-caps class="quiet-btn full" :label="t('paper.full')" to="/paper" />
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import NewspaperSheet from './NewspaperSheet.vue'
import { useGameStore } from '@/stores/game'
import { published } from '@/story/paper'

const { t } = useI18n()
const game = useGameStore()
const papers = computed(() => published(game.s))
</script>

<style scoped>
.panel { padding: 10px 20px 28px; }
.full { width: 100%; margin-top: 16px; }
@media (max-width: 1023px) { .panel { padding: 8px 12px 24px; } }
</style>
