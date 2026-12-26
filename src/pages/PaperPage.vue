<template>
  <q-page class="news">
    <q-btn flat no-caps class="back" :to="game.s ? '/play' : '/'" :icon="symOutlinedArrowBack" :label="t('common.back')" />
    <h1>{{ t('paper.title') }}</h1>
    <p class="intro">{{ t(album ? 'paper.albumText' : 'paper.intro') }}</p>

    <div class="pick">
      <button type="button" :aria-pressed="!album" @click="album = false">{{ t('paper.now') }}</button>
      <button type="button" :aria-pressed="album" @click="album = true">{{ t('paper.album') }}</button>
    </div>
    <p v-if="album" class="count">{{ t('paper.count', { n: found.length, total: ARTICLES.length }) }}</p>

    <NewspaperSheet v-if="shown.length" :key="String(album)" :articles="shown" />
    <p v-else class="intro">{{ t('paper.none') }}</p>

    <section v-if="album && missing.length" class="missing">
      <h2>{{ t('paper.missing') }}</h2>
      <p class="muted">{{ t('paper.missingText') }}</p>
      <ul><li v-for="a in missing" :key="a.id"><b>{{ date(a.date) }}</b>{{ t('paper.page', { n: a.page }) }}</li></ul>
    </section>
  </q-page>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { symOutlinedArrowBack } from '@quasar/extras/material-symbols-outlined'
import NewspaperSheet from '@/components/NewspaperSheet.vue'
import { useGameStore } from '@/stores/game'
import { useLibraryStore } from '@/stores/library'
import { ARTICLES, published } from '@/story/paper'

const { t, locale } = useI18n()
const game = useGameStore()
const library = useLibraryStore()
const album = ref(!game.s)

const current = computed(() => (game.s ? published(game.s) : []))
const found = computed(() => ARTICLES.filter((a) => library.clips[a.id]))
const missing = computed(() => ARTICLES.filter((a) => !library.clips[a.id]))
const shown = computed(() => (album.value ? found.value : current.value))
const date = (iso) => new Intl.DateTimeFormat(locale.value === 'bg' ? 'bg-BG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso))

onMounted(() => {
  library.clip(current.value) // games started before the paper existed
  game.unread.paper = false
})
</script>

<style scoped lang="scss">
.news { position: relative; z-index: 2; max-width: 1160px; margin: 0 auto; padding: 16px clamp(12px, 4vw, 48px) 72px; }
.back { margin-left: -14px; min-height: 44px; color: var(--muted); }
h1 { font-size: clamp(3.5rem, 9vw, 6.5rem); font-weight: 900; margin: 8px 0 14px; }
.intro { font: 500 1.1875rem/1.5 var(--prose); max-width: 42rem; margin-bottom: 18px; }
.count { font-weight: 600; margin-bottom: 14px; }
.pick { display: inline-flex; border: 1px solid var(--line); margin-bottom: 18px;
  button { min-height: 48px; padding: 0 22px; background: none; border: 0; color: var(--text); font: 600 1.0625rem var(--ui); cursor: pointer; }
  button + button { border-left: 1px solid var(--line); }
  [aria-pressed='true'] { background: var(--taxi); color: var(--taxi-ink); }
}
.missing { margin-top: 40px; h2 { margin-bottom: 8px; } ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 0 32px; margin-top: 14px; } li { padding: 11px 0; border-top: 1px solid var(--line); color: var(--muted); display: flex; justify-content: space-between; gap: 12px; } }
</style>
