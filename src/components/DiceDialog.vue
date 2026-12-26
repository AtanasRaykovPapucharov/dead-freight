<template>
  <q-dialog
    :model-value="!!choice" no-backdrop-dismiss :no-esc-dismiss="!!result" :aria-label="t(choice ? `skill.${o.skill}` : 'dice.roll')"
    @update:model-value="(open) => !open && !result && emit('cancel')"
  >
    <div v-if="choice" class="sheet dice">
      <p class="deed">{{ text }}</p>
      <TipCard id="dice" />

      <div class="table" aria-hidden="true">
        <div v-for="i in 2" :key="i" class="cube" :class="{ rolling }" :style="{ transform: pose(i - 1) }">
          <div v-for="f in 6" :key="f" class="face" :class="'f' + f"><i v-for="d in PIPS[f]" :key="d" :style="{ gridArea: d }" /></div>
        </div>
      </div>

      <div class="verdict" role="status">
        <template v-if="result && !rolling">
          <h2 :class="result.ok ? 'good' : 'bad'">{{ result.ok ? t('dice.ok') : t('dice.fail') }}</h2>
          <p>{{ result.a }} + {{ result.b }}<span v-if="result.bonus"> {{ result.bonus > 0 ? '+' : '−' }} {{ Math.abs(result.bonus) }}</span> = {{ result.total }}. {{ t('dice.target') }} {{ result.dc }}.</p>
        </template>
        <template v-else-if="rolling"><h2>{{ t('dice.rolling') }}</h2><p>&nbsp;</p></template>
        <template v-else>
          <h2>{{ t(`skill.${o.skill}`) }}, {{ o.chance }}%</h2>
          <p>{{ needText }}</p>
        </template>
      </div>

      <dl>
        <div><dt>{{ t('dice.target') }}</dt><dd>{{ o.dc }}</dd></div>
        <div><dt>{{ t(`skill.${o.skill}`) }}</dt><dd>+{{ o.base }}</dd></div>
        <div v-if="o.gun"><dt>{{ t('dice.gun') }}</dt><dd>+{{ o.gun }}</dd></div>
        <div v-if="o.heat"><dt>{{ t('dice.heat') }}</dt><dd>−{{ o.heat }}</dd></div>
      </dl>

      <button v-if="!result && offer" type="button" class="mate" :aria-pressed="assist" @click="assist = !assist">
        <span class="face-of"><PortraitBust who="partner" /></span>
        <span>{{ t(assist ? 'dice.assistOn' : 'dice.assist', { name: hero.pfirst, skill: t(`skill.${o.skill}`), n: offer, m: game.s.skills[o.skill] }) }}<em v-if="assist">{{ t('dice.assistOff') }}</em></span>
      </button>

      <div class="acts">
        <template v-if="!result">
          <q-btn unelevated no-caps class="main-btn" autofocus :label="t('dice.roll')" @click="roll" />
          <q-btn flat no-caps class="quiet-btn" :label="t('dice.cancel')" @click="emit('cancel')" />
        </template>
        <template v-else>
          <q-btn ref="next" unelevated no-caps class="main-btn" :disable="rolling" :label="t('dice.next')" @click="emit('done', choice, result)" />
          <q-btn
            v-if="!result.ok && game.s.luck > 0" flat no-caps class="quiet-btn" :disable="rolling"
            :label="`${t('dice.luck')} (${t('dice.leftover', { n: game.s.luck })})`" @click="again"
          />
        </template>
      </div>
    </div>
  </q-dialog>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from '@/stores/game'
import PortraitBust from './PortraitBust.vue'
import TipCard from './TipCard.vue'
import { useSound } from '@/composables/useSound'
import { useStory } from '@/composables/useStory'

const props = defineProps({ choice: { type: Object, default: null }, text: { type: String, default: '' } })
const emit = defineEmits(['done', 'cancel'])
const { t } = useI18n()
const game = useGameStore()
const sound = useSound()

const result = ref(null)
const rolling = ref(false)
const next = ref(null)
const turns = ref(0)
const assist = ref(false) // roll with the partner's skill
const { hero } = useStory()
const o = computed(() => props.choice && game.odds(props.choice, assist.value))
const offer = computed(() => props.choice && game.canAssist(props.choice) && game.partner.skills[props.choice.check.skill])
const needText = computed(() => (o.value.need <= 3 ? t('dice.always') : o.value.need >= 12 ? t('dice.only') : t('dice.need', { n: o.value.need })))

const PIPS = { 1: ['e'], 2: ['a', 'i'], 3: ['a', 'e', 'i'], 4: ['a', 'c', 'g', 'i'], 5: ['a', 'c', 'e', 'g', 'i'], 6: ['a', 'c', 'd', 'f', 'g', 'i'] }
const FACE = { 1: [0, 0], 2: [0, -90], 3: [-90, 0], 4: [90, 0], 5: [0, 90], 6: [0, 180] }
function pose (i) {
  const [x, y] = FACE[result.value ? (i ? result.value.b : result.value.a) : (i ? 5 : 2)]
  const spin = turns.value * 360
  return `rotateX(${-14 + (i ? 4 : 0)}deg) rotateY(${i ? 20 : -20}deg) rotateX(${x + spin * (i ? 1 : 2)}deg) rotateY(${y + spin * (i ? 2 : 1)}deg)`
}

function roll () {
  if (assist.value && !result.value) game.spendAssist()
  result.value = game.roll(props.choice, assist.value)
  turns.value++
  rolling.value = true
  sound.dice()
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setTimeout(async () => {
    rolling.value = false
    await nextTick()
    next.value?.$el.focus({ preventScroll: true }) // the roll button is gone, so hand the keyboard on
  }, calm ? 0 : 1000)
}
function again () {
  game.spendLuck()
  roll()
}
watch(() => props.choice, () => { assist.value = false; result.value = null; rolling.value = false; turns.value = 0 })
</script>

<style scoped lang="scss">
.dice { width: min(440px, 92vw); padding: 24px 24px 20px; }
.deed { font: italic 1.0625rem/1.45 var(--prose); color: var(--muted); }
.table { display: flex; justify-content: center; gap: 44px; padding: 34px 0 30px; perspective: 700px; }
.cube { width: 64px; height: 64px; position: relative; transform-style: preserve-3d; &.rolling { transition: transform 1s cubic-bezier(.2, .7, .25, 1); } }
.face {
  position: absolute; inset: 0; padding: 9px; background: #eef2ee; border: 1px solid #b9c5c3; border-radius: 9px; backface-visibility: hidden;
  display: grid; grid-template: 'a b c' 1fr 'd e f' 1fr 'g h i' 1fr / 1fr 1fr 1fr; place-items: center;
  i { width: 11px; height: 11px; border-radius: 50%; background: #14262f; }
  &.f1 i { width: 17px; height: 17px; background: #b8324a; }
  &.f1 { transform: translateZ(32px); } &.f2 { transform: rotateY(90deg) translateZ(32px); } &.f3 { transform: rotateX(90deg) translateZ(32px); }
  &.f4 { transform: rotateX(-90deg) translateZ(32px); } &.f5 { transform: rotateY(-90deg) translateZ(32px); } &.f6 { transform: rotateY(180deg) translateZ(32px); }
}
.verdict { text-align: center; min-height: 72px; h2 { font-size: 2.25rem; margin-bottom: 6px; } .good { color: var(--calm); } .bad { color: var(--alarm); } }
dl { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 20px; margin: 14px 0 20px; color: var(--muted); div { display: flex; gap: 6px; } dd { margin: 0; font-weight: 700; color: var(--text); } }
.mate { display: grid; grid-template-columns: 48px 1fr; gap: 12px; align-items: center; width: 100%; margin-bottom: 14px; padding: 0 12px 0 0; min-height: 48px; text-align: left; background: var(--page); color: var(--text); border: 0; cursor: pointer; font: 600 1.0625rem/1.2 var(--ui);
  .face-of { width: 48px; height: 48px; } em { display: block; font-style: normal; font-weight: 500; text-decoration: underline; } &:hover { box-shadow: 0 0 0 2px var(--trail); } &[aria-pressed='true'] { box-shadow: 0 0 0 4px var(--taxi); }
}
.acts { display: flex; flex-direction: column; gap: 10px; }
@media (max-height: 480px) { .dice { padding: 16px 20px; } .table { padding: 18px 0 16px; } .verdict { min-height: 0; } }
</style>
