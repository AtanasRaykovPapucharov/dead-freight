<template>
  <q-page class="ends">
    <q-btn flat no-caps class="back" to="/" :icon="symOutlinedArrowBack" :label="t('settings.quit')" />
    <h1>{{ t('endings.title') }}</h1>
    <p class="intro">{{ t('endings.intro') }} {{ t('title.found', { n: library.endings.length, total: ENDINGS.length }) }}.</p>
    <ul>
      <li v-for="id in ENDINGS" :key="id" :class="{ got: library.endings.includes(id) }">
        <h2>{{ library.endings.includes(id) ? t(`endings.${id}`) : '?' }}</h2>
        <p>{{ library.endings.includes(id) ? t(`endingHint.${id}`) : t('endings.hidden') }}</p>
      </li>
    </ul>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { symOutlinedArrowBack } from '@quasar/extras/material-symbols-outlined'
import { useLibraryStore } from '@/stores/library'
import { ENDINGS } from '@/story/scenes'

const { t } = useI18n()
const library = useLibraryStore()
</script>

<style scoped lang="scss">
.ends { position: relative; z-index: 2; max-width: 1120px; margin: 0 auto; padding: 16px clamp(20px, 4vw, 48px) 64px; }
.back { margin-left: -14px; min-height: 44px; color: var(--muted); }
h1 { font-size: clamp(3.5rem, 9vw, 6.5rem); font-weight: 900; margin: 8px 0 14px; }
.intro { font: 500 1.1875rem/1.5 var(--prose); margin-bottom: 32px; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 0 40px; }
li { padding: 16px 0 26px; border-top: 6px solid var(--line); color: var(--muted); h2 { margin-bottom: 6px; } }
.got { border-color: var(--trail); color: var(--text); }
</style>
