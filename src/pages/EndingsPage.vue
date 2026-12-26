<template>
  <q-page class="ends">
    <q-btn flat no-caps class="back" to="/" :icon="symOutlinedArrowBack" :label="t('settings.quit')" />
    <h1>{{ t('endings.title') }}</h1>
    <p class="intro">{{ t('endings.intro') }} {{ t('title.found', { n: library.endings.length, total: ENDINGS[1].length + ENDINGS[2].length }) }}.</p>
    <q-btn v-if="game.s" flat no-caps class="quiet-btn" :label="t('paths.see')" to="/paths" />

    <section v-for="n in [1, 2]" :key="n">
      <h2>{{ t(`endings.case${n}`) }}</h2>
      <ul>
        <li v-for="id in ENDINGS[n]" :key="id" :class="{ got: got(id) }">
          <h3>{{ got(id) ? t(`endings.${id}`) : '?' }}</h3>
          <p>{{ got(id) ? t(`endingHint.${id}`) : id === 'air' ? t('endings.onlyRep') : id === 'pair' ? t('endings.onlyPair') : t('endings.hidden') }}</p>
        </li>
      </ul>
    </section>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { symOutlinedArrowBack } from '@quasar/extras/material-symbols-outlined'
import { useGameStore } from '@/stores/game'
import { useLibraryStore } from '@/stores/library'
import { ENDINGS } from '@/story/scenes'

const { t } = useI18n()
const game = useGameStore()
const library = useLibraryStore()
const got = (id) => library.endings.includes(id)
</script>

<style scoped lang="scss">
.ends { position: relative; z-index: 2; max-width: 1120px; margin: 0 auto; padding: 16px clamp(20px, 4vw, 48px) 64px; }
.back { margin-left: -14px; min-height: 44px; color: var(--muted); }
h1 { font-size: clamp(3.5rem, 9vw, 6.5rem); font-weight: 900; margin: 8px 0 14px; }
.intro { font: 500 1.1875rem/1.5 var(--prose); margin-bottom: 18px; }
h2 { font-size: 2.5rem; margin: 40px 0 16px; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 0 40px; }
li { padding: 14px 0 24px; border-top: 6px solid var(--line); color: var(--muted); h3 { font-size: 1.875rem; margin-bottom: 6px; } }
.got { border-color: var(--trail); color: var(--text); }
</style>
