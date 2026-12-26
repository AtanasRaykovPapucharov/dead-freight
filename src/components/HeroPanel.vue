<template>
  <section class="hero">
    <header>
      <div class="face"><PortraitBust who="me" /></div>
      <div>
        <h2>{{ hero.full }}</h2>
        <p class="muted">{{ t(`hero.${game.s.trade}`) }}. {{ t(`endings.case${game.caseNo}`) }}, {{ t(`act.${game.s.act}`) }}. {{ t(`level.${game.s.level}`) }}.</p>
      </div>
    </header>

    <dl class="stats">
      <div v-for="k in ['hp', 'luck', 'heat', 'money']" :key="k">
        <dt>{{ t(`stat.${k}`) }}</dt>
        <dd><b>{{ k === 'money' ? money(game.s.money) : game.s[k] }}<small v-if="k === 'hp'"> / {{ HP_MAX }}</small></b><span class="muted">{{ t(`stat.${k}Text`) }}</span></dd>
      </div>
    </dl>

    <h3>{{ t('profile.skills') }}</h3>
    <p v-if="game.s.points" class="points">{{ t('profile.points', game.s.points) }}</p>
    <ul class="skills">
      <li v-for="k in SKILLS" :key="k">
        <div><strong>{{ t(`skill.${k}`) }}</strong><span class="muted">{{ t(`skillText.${k}`) }}</span></div>
        <b class="value" :aria-label="String(game.s.skills[k])">{{ game.s.skills[k] }}</b>
        <q-btn v-if="game.s.points && game.s.skills[k] < SKILL_MAX" unelevated class="plus" :icon="symOutlinedAdd" :aria-label="t('profile.raise', { skill: t(`skill.${k}`) })" @click="game.raise(k)" />
      </li>
    </ul>
    <p class="xp muted">{{ t('profile.xp') }}: {{ game.s.xp }} / {{ XP_STEP }}</p>

    <template v-if="game.partner">
      <h3>{{ t('profile.partner') }}</h3>
      <div class="mate">
        <div class="face"><PortraitBust who="partner" /></div>
        <div>
          <strong>{{ hero.pfull }}</strong>
          <span class="muted">{{ t(`hero.${game.partner.trade}`) }}. {{ t(game.partner.trade === 'pi' ? 'profile.partnerPi' : 'profile.partnerRep') }}</span>
          <em>{{ trustOf('partner') }}. {{ game.s.away ? t('profile.away', { place: t(`place.${game.s.away}`) }) : t('profile.here') }}</em>
        </div>
      </div>
      <dl class="his"><div v-for="k in SKILLS" :key="k"><dt>{{ t(`skill.${k}`) }}</dt><dd>{{ game.partner.skills[k] }}</dd></div></dl>
      <p class="muted">{{ t(game.s.assist ? 'profile.assist' : 'profile.assistUsed') }}</p>
    </template>

    <h3>{{ t('profile.pocket') }}</h3>
    <ul class="items">
      <li v-for="id in game.s.items" :key="id">
        <div><strong>{{ t(`item.${id}`) }}</strong><span class="muted">{{ t(`itemText.${id}`) }}</span></div>
        <q-btn v-if="id === 'flask' && game.s.flask" flat no-caps class="quiet-btn" :disable="game.s.hp >= HP_MAX" :label="`${t('profile.drink')} (${game.s.flask})`" @click="game.drink()" />
      </li>
    </ul>

    <h3>{{ t('profile.people') }}</h3>
    <p v-if="!game.people.length" class="muted">{{ t('profile.nobody') }}</p>
    <ul class="people">
      <li v-for="id in game.people" :key="id">
        <div class="face"><PortraitBust :who="id" /></div>
        <div>
          <strong>{{ t(`person.${id}`) }}</strong>
          <span class="muted">{{ t(`personText.${id}`) }}</span>
          <em v-if="id in game.s.trust">{{ trustOf(id) }}</em>
        </div>
      </li>
    </ul>

    <h3>{{ t('profile.log') }}</h3>
    <p v-if="!game.s.log.length" class="muted">{{ t('profile.logEmpty') }}</p>
    <ol class="log">
      <li v-for="(e, i) in log" :key="i">
        <span class="muted">{{ clock(e.time) }}. {{ titleOf(e.scene) }}</span>
        {{ e.text }}
      </li>
    </ol>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { symOutlinedAdd } from '@quasar/extras/material-symbols-outlined'
import PortraitBust from './PortraitBust.vue'
import { useGameStore } from '@/stores/game'
import { useFormat } from '@/composables/useFormat'
import { useStory } from '@/composables/useStory'
import { HP_MAX, SKILLS, SKILL_MAX, XP_STEP } from '@/story/data'

const { t, tm } = useI18n()
const game = useGameStore()
const { hero, choiceText, titleOf } = useStory()
const { clock, money } = useFormat()
const trustOf = (id) => tm('profile.trust')[Math.max(-2, Math.min(2, game.s.trust[id])) + 2]
const log = computed(() => game.s.log.filter((e) => e.index >= 0).map((e) => ({ ...e, text: choiceText(e.scene, e.index) })).reverse())
</script>

<style scoped lang="scss">
.hero { padding: 28px 28px 40px; }
header { display: flex; gap: 18px; align-items: center; .face { width: 96px; height: 96px; flex: none; } > div:last-child { min-width: 0; } h2 { font-size: clamp(2rem, 9vw, 2.75rem); margin-bottom: 4px; overflow-wrap: anywhere; } }
h3 { margin: 36px 0 10px; }
.stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px 24px; margin: 28px 0 0; line-height: 1.3;
  dt { font-weight: 700; } dd { margin: 0; } b { display: block; font: 800 2.75rem/1 var(--display); color: var(--mark); small { font-size: 1.5rem; } }
}
.points { color: var(--mark); font-weight: 700; margin-bottom: 6px; }
.skills li, .items li { display: grid; grid-template-columns: 1fr auto auto; gap: 14px; align-items: center; padding: 11px 0; border-top: 1px solid var(--line); line-height: 1.3; }
strong { display: block; font-size: 1.125rem; }
.value { font: 800 2.25rem/1 var(--display); min-width: 1.2ch; text-align: right; }
.plus { background: var(--taxi); color: var(--taxi-ink); width: 44px; height: 44px; }
.xp { margin-top: 8px; }
.his { display: grid; grid-template-columns: repeat(5, auto); justify-content: space-between; margin: 12px 0 10px; dt { color: var(--muted); } dd { margin: 0; font: 800 1.875rem/1 var(--display); } }
.mate { padding-top: 11px; }
.mate, .people li { display: grid; grid-template-columns: 56px 1fr; gap: 14px; line-height: 1.3; }
.people li { padding: 11px 0; border-top: 1px solid var(--line); }
.mate, .people { .face { width: 56px; height: 56px; } em { display: block; color: var(--mark); font-style: normal; font-weight: 600; } }
.log li { padding: 9px 0; border-top: 1px solid var(--line); line-height: 1.35; span { display: block; } }
@media (max-width: 1023px) { .hero { padding: 24px 20px 32px; } }
</style>
