<template>
  <section class="notes">
    <header>
      <h2>{{ t('notes.strength') }}</h2>
      <ol class="scale" :aria-label="tm('notes.levels')[game.caseLevel]">
        <li v-for="(l, i) in tm('notes.levels')" :key="l" :class="{ on: i <= game.caseLevel, now: i === game.caseLevel }">{{ l }}</li>
      </ol>
    </header>

    <template v-if="game.advice.length">
      <h3>{{ t('advice.title') }}</h3>
      <ul class="todo"><li v-for="id in game.advice" :key="id">{{ t(`advice.${id}`, hero) }}</li></ul>
    </template>

    <p v-if="!game.s.clues.length" class="muted">{{ t('notes.empty') }}</p>
    <template v-else>
      <h3>{{ t('notes.clues') }}</h3>
      <p class="muted">{{ t('notes.connectHint') }}</p>
      <p class="links">{{ game.openLinks ? t('notes.remaining', game.openLinks) : game.allLinks ? t('notes.allFound') : '' }}</p>
      <ul>
        <li v-for="id in clues" :key="id">
          <button type="button" class="clue" :class="{ on: pair.includes(id) }" :aria-pressed="pair.includes(id)" @click="toggle(id)">
            <strong>{{ t(`clue.${id}[0]`) }}</strong>
            <span>{{ t(`clue.${id}[1]`) }}</span>
            <em v-if="CLUES[id]">{{ t('notes.weight') }} {{ '●'.repeat(CLUES[id]) }}</em>
          </button>
        </li>
      </ul>
    </template>

    <template v-if="game.s.deductions.length">
      <h3>{{ t('notes.theories') }}</h3>
      <ul>
        <li v-for="id in game.s.deductions" :key="id" class="theory">
          <strong>{{ t(`deduction.${id}[0]`) }}</strong><span>{{ t(`deduction.${id}[1]`) }}</span>
        </li>
      </ul>
    </template>

    <div v-if="pair.length || message" class="bar" role="status">
      <span>{{ message || (pair.length === 1 ? t('notes.one') : pair.map((id) => t(`clue.${id}[0]`)).join(' + ')) }}</span>
      <q-btn v-if="pair.length === 2" unelevated no-caps class="main-btn" :label="t('notes.ready')" @click="connect" />
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStory } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'
import { CLUES, DEDUCTIONS } from '@/story/data'

const { t, tm } = useI18n()
const game = useGameStore()
const { hero } = useStory()
const pair = ref([])
const message = ref('')
const clues = computed(() => [...game.s.clues].reverse())

function toggle (id) {
  message.value = ''
  if (pair.value.includes(id)) pair.value = pair.value.filter((x) => x !== id)
  else pair.value = [...pair.value.slice(-1), id]
}
function connect () {
  const [a, b] = pair.value
  const known = game.s.deductions.some((d) => DEDUCTIONS[d].includes(a) && DEDUCTIONS[d].includes(b))
  const id = game.deduce(a, b)
  message.value = id ? `${t(`deduction.${id}[0]`)}. ${t(`deduction.${id}[1]`)}` : t(known ? 'notes.known' : 'notes.miss')
  pair.value = []
}
</script>

<style scoped lang="scss">
.notes { padding: 28px 28px 40px; }
h2 { margin-bottom: 14px; }
h3 { margin: 32px 0 8px; }
.scale { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px;
  li { border-top: 8px solid var(--line); padding-top: 6px; color: var(--muted); line-height: 1.15; }
  .on { border-color: var(--trail); } .now { color: var(--text); font-weight: 700; }
}
.todo { font: italic 500 1.125rem/1.4 var(--prose); li { padding: 8px 0 8px 18px; position: relative; &::before { content: ''; position: absolute; left: 0; top: 1.05em; width: 9px; height: 2px; background: var(--trail); } } }
.links { color: var(--mark); font-weight: 600; margin: 6px 0 12px; &:empty { display: none; } }
.clue { display: block; width: calc(100% + 24px); margin: 0 -12px; padding: 13px 12px; text-align: left; background: none; border: 0; border-top: 1px solid var(--line); color: var(--text); cursor: pointer; font: 400 1.0625rem/1.4 var(--ui);
  strong { display: block; font-weight: 750; font-size: 1.1875rem; }
  em { display: block; font-style: normal; color: var(--mark); margin-top: 2px; }
  &:hover { background: var(--surface); }
  &.on { background: var(--taxi); color: var(--taxi-ink); em { color: inherit; } }
}
.theory { padding: 13px 0; border-top: 1px solid var(--line); line-height: 1.4; strong { display: block; font-size: 1.1875rem; color: var(--mark); } }
.bar { position: sticky; bottom: 0; margin: 20px -28px -40px; padding: 16px 28px; background: var(--surface); border-top: 6px solid var(--taxi); display: flex; gap: 16px; align-items: center; justify-content: space-between; flex-wrap: wrap; font-weight: 600; }
@media (max-width: 1023px) { .notes { padding: 24px 20px 32px; } .bar { margin: 20px -20px -32px; padding: 14px 20px; bottom: calc(64px + env(safe-area-inset-bottom)); } }
@media (max-width: 1023px) and (max-height: 480px) { .bar { bottom: calc(46px + env(safe-area-inset-bottom)); } }
</style>
