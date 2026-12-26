<template>
  <q-page class="make">
    <div class="wrap">
      <q-btn flat no-caps class="back" to="/" :icon="symOutlinedArrowBack" :label="t('common.back')" />
      <h1>{{ t('hero.title') }}</h1>

      <div class="trades" role="radiogroup" :aria-label="t('hero.trade')">
        <button v-for="k in ['pi', 'rep']" :key="k" type="button" role="radio" :aria-checked="trade === k" @click="setTrade(k)">
          <span class="face"><PortraitBust who="me" :trade="k" /></span>
          <span class="say"><strong>{{ t(`hero.${k}`) }}</strong>{{ t(`hero.${k}Text`) }}</span>
        </button>
      </div>

      <p class="also"><span class="face"><PortraitBust who="partner" :trade="trade" /></span>{{ t('hero.partner', { name: mate }) }}</p>

      <section class="cols">
        <div>
          <h2>{{ t('hero.name') }}</h2>
          <div class="names">
            <q-input v-model.trim="first" outlined maxlength="16" :label="t('hero.first')" @update:model-value="named = true" />
            <q-input v-model.trim="last" outlined maxlength="20" :label="t('hero.last')" :error="!last" :error-message="t('hero.nameHint')" @update:model-value="named = true" />
          </div>

          <h2>{{ t('hero.keepsake') }}</h2>
          <div class="things" role="radiogroup" :aria-label="t('hero.keepsake')">
            <button v-for="k in KEEPSAKES" :key="k" type="button" role="radio" :aria-checked="keepsake === k" @click="keepsake = k"><strong>{{ t(`item.${k}`) }}</strong>{{ t(`itemText.${k}`) }}</button>
          </div>
        </div>

        <div>
          <h2>{{ t('level.title') }}</h2>
          <div class="things" role="radiogroup" :aria-label="t('level.title')">
            <button v-for="l in Object.keys(LEVELS)" :key="l" type="button" role="radio" :aria-checked="level === l" @click="level = l"><strong>{{ t(`level.${l}`) }}</strong>{{ t(`level.${l}Text`) }}</button>
          </div>
          <p class="muted later">{{ t('level.change') }}</p>
          <h2>{{ t('hero.skills') }}</h2>
          <p class="points" role="status">{{ left ? t('hero.points', left) : t('hero.pointsDone') }}</p>
          <ul>
            <li v-for="k in SKILLS" :key="k">
              <div><strong>{{ t(`skill.${k}`) }}</strong><span class="muted">{{ t(`skillText.${k}`) }}</span></div>
              <q-btn flat class="step" :icon="symOutlinedRemove" :disable="!extra[k]" :aria-label="t('hero.less', { skill: t(`skill.${k}`) })" @click="extra[k]--" />
              <b>{{ base[k] + extra[k] }}</b>
              <q-btn flat class="step" :icon="symOutlinedAdd" :disable="!left || base[k] + extra[k] >= 5" :aria-label="t('hero.more', { skill: t(`skill.${k}`) })" @click="extra[k]++" />
            </li>
          </ul>
        </div>
      </section>
    </div>

    <footer>
      <span v-if="blocker" class="muted">{{ blocker }}</span>
      <q-btn unelevated no-caps class="main-btn" :disable="!!blocker" :label="t('hero.begin')" @click="begin" />
    </footer>
  </q-page>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { symOutlinedAdd, symOutlinedArrowBack, symOutlinedRemove } from '@quasar/extras/material-symbols-outlined'
import PortraitBust from '@/components/PortraitBust.vue'
import { useHeroName } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'
import { FREE_POINTS, KEEPSAKES, LEVELS, SKILLS, TRADES } from '@/story/data'

const { t, tm, locale } = useI18n()
const router = useRouter()
const game = useGameStore()

const trade = ref('pi')
const keepsake = ref('revolver')
const level = ref('normal')
const extra = reactive({ fists: 0, nose: 0, charm: 0, street: 0, nerve: 0 })
const base = computed(() => TRADES[trade.value])
const left = computed(() => FREE_POINTS - Object.values(extra).reduce((a, b) => a + b, 0))

const first = ref('')
const last = ref('')
const named = ref(false) // the player typed a name, so stop suggesting ours
const suggest = () => { if (!named.value) [first.value, last.value] = tm(`names.${trade.value}`) }
watch(locale, suggest, { immediate: true })

function setTrade (k) {
  trade.value = k
  for (const s of SKILLS) extra[s] = 0
  suggest()
}
const heroName = useHeroName()
const mate = computed(() => heroName({ trade: trade.value, named: true, first: first.value, last: last.value }).pfull)
const blocker = computed(() => (!last.value ? t('hero.needName') : left.value ? t('hero.needPoints', left.value) : ''))
function begin () {
  const skills = Object.fromEntries(SKILLS.map((k) => [k, base.value[k] + extra[k]]))
  game.start({ trade: trade.value, first: first.value, last: last.value, named: named.value, skills, keepsake: keepsake.value, level: level.value })
  router.push('/play')
}
</script>

<style scoped lang="scss">
.make { position: relative; z-index: 2; }
.wrap { max-width: 1120px; margin: 0 auto; padding: 16px clamp(20px, 4vw, 48px) 130px; }
.back { margin-left: -14px; min-height: 44px; color: var(--muted); }
h1 { font-size: clamp(3.5rem, 9vw, 6.5rem); font-weight: 900; margin: 8px 0 24px; }
h2 { margin: 36px 0 14px; }
strong { display: block; font-size: 1.1875rem; line-height: 1.2; }
.trades { display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  button { display: grid; grid-template-columns: 148px 1fr; text-align: left; padding: 0; background: var(--surface); color: var(--text); border: 0; cursor: pointer; font: 400 1.0625rem/1.4 var(--ui); outline-offset: 3px; }
  .face { height: 148px; } .say { padding: 14px 18px; } strong { font: 800 1.875rem/1 var(--display); margin-bottom: 8px; }
  [aria-checked='true'] { box-shadow: 0 0 0 5px var(--taxi); }
}
.also { display: flex; align-items: center; gap: 14px; margin-top: 18px; font: 500 1.1875rem/1.4 var(--prose); .face { flex: none; width: 48px; height: 48px; } }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 56px; }
.names { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.things button { display: block; width: 100%; text-align: left; padding: 12px 16px; background: none; border: 0; border-top: 1px solid var(--line); color: var(--text); cursor: pointer; font: 400 1.0625rem/1.35 var(--ui);
  &:hover { background: var(--surface); } &[aria-checked='true'] { background: var(--taxi); color: var(--taxi-ink); }
}
.later { margin-top: 10px; }
.points { color: var(--mark); font-weight: 700; margin-bottom: 8px; }
li { display: grid; grid-template-columns: 1fr 44px 1.6ch 44px; gap: 6px; align-items: center; padding: 11px 0; border-top: 1px solid var(--line); line-height: 1.3; b { font: 800 2.25rem/1 var(--display); text-align: center; } }
.step { width: 44px; height: 44px; border: 1px solid var(--line); }
footer { position: fixed; inset: auto 0 0; background: var(--page); border-top: 1px solid var(--line); display: flex; justify-content: flex-end; align-items: center; gap: 20px; padding: 12px clamp(20px, 4vw, 48px) calc(12px + env(safe-area-inset-bottom)); }
@media (max-width: 899px) {
  .trades, .cols { grid-template-columns: 1fr; }
  .trades button { grid-template-columns: 112px 1fr; .face { height: 100%; min-height: 112px; :deep(svg) { object-fit: cover; } } }
  footer { justify-content: space-between; span { line-height: 1.2; } .main-btn:only-child { width: 100%; } }
}
</style>
