<template>
  <!-- The name is painted like a hull: pale above, red below the waterline. The badge fills the shorter line. -->
  <h1 class="logo" :aria-label="t('app.title')">
    <span v-for="(word, i) in words" :key="word" class="deck" aria-hidden="true"><span class="word" :class="{ hull: i, tight: i && short }">{{ word }}</span><span v-if="i === short" class="badge"><BrandMark /></span></span>
  </h1>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BrandMark from './BrandMark.vue'

const { t } = useI18n()
const words = computed(() => t('app.title').split(' '))
const short = computed(() => (words.value[0].length < words.value[1].length ? 0 : 1))
</script>

<style scoped lang="scss">
.logo { font-weight: 900; line-height: .79; text-transform: uppercase; white-space: nowrap; margin-left: -.03em; width: max-content; max-width: 100%; }
.deck { display: flex; align-items: baseline; justify-content: space-between; gap: .06em; }
.tight { letter-spacing: -.022em; }
.badge { flex: none; width: .655em; height: .655em; }
@supports (background-clip: text) or (-webkit-background-clip: text) {
  .hull { color: transparent; -webkit-background-clip: text; background-clip: text;
    background-image: linear-gradient(to bottom, var(--text) 0 61%, transparent 61% 64%, var(--keel) 64% 100%); }
}
@media (forced-colors: active) { .hull { color: CanvasText; background: none; } }
</style>
