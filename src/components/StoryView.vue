<template>
  <article class="story" :class="'size-' + settings.textSize">
    <p v-if="echo" class="echo">
      <span>{{ t('play.echo') }}: {{ echo.text }}</span>
      <strong v-if="echo.roll" :class="echo.roll.ok ? 'good' : 'bad'">
        {{ t(echo.roll.ok ? 'play.passed' : 'play.failed', { skill: t(`skill.${echo.roll.skill}`) }) }}, {{ t('play.rolled', echo.roll) }}
      </strong>
    </p>

    <div v-if="picture" class="picture"><SceneArt :id="picture" /></div>
    <h1 ref="heading" tabindex="-1">{{ title }}</h1>
    <q-btn
      v-if="voice.supported" flat no-caps class="listen" :icon="voice.reading.value ? symOutlinedStop : symOutlinedRecordVoiceOver"
      :label="t(voice.reading.value ? 'voice.stop' : 'voice.read')" @click="toggleVoice"
    />

    <template v-for="b in blocks" :key="b.key">
      <blockquote v-if="b.who === 'note'" class="note" :class="{ spoken: voice.current.value === b.key }">{{ b.text }}</blockquote>
      <div v-else-if="b.who" class="line" :class="{ mine: b.who === 'me', spoken: voice.current.value === b.key }">
        <div class="face"><PortraitBust :who="b.who" /></div>
        <div><strong>{{ personName(b.who) }}</strong><p>{{ b.text }}</p></div>
      </div>
      <p v-else class="prose" :class="{ spoken: voice.current.value === b.key }">{{ b.text }}</p>
    </template>

    <ul v-if="changes.length" class="changes">
      <li v-for="(c, i) in changes" :key="i" :class="c.tone"><q-icon :name="c.icon" size="20px" aria-hidden="true" />{{ c.text }}</li>
    </ul>

    <TipCard v-if="game.openLinks && !game.s.ended" id="links" :action="t('tips.linksGo')" @act="emit('notes')" />

    <section v-if="game.s.ended" class="ending">
      <p>{{ endingNo ? `${t('play.ending')} ${endingNo} / ${endings.length}. ` : '' }}{{ t('play.caseAt', { level: tm('notes.levels')[game.caseLevel] }) }}.</p>
      <q-btn v-if="secondCase" unelevated no-caps class="main-btn" :label="`${t('title.second')}: ${t('endings.case2')}`" @click="game.startSecondCase()" />
      <q-btn :unelevated="!secondCase" :flat="secondCase" no-caps :class="secondCase ? 'quiet-btn' : 'main-btn'" :label="t('paths.see')" to="/paths" />
      <q-btn flat no-caps class="quiet-btn" :label="t('paper.open')" to="/paper" />
      <q-btn flat no-caps class="quiet-btn" :label="t('play.retry')" @click="game.retry()" />
      <q-btn flat no-caps class="quiet-btn" :label="t('play.again')" to="/hero" />
      <q-btn flat no-caps class="quiet-btn" :label="t('endings.title')" to="/endings" />
    </section>

    <nav v-else class="choices" :aria-label="t('play.echo')">
      <TipCard v-if="game.leads.length" id="hub" />
      <TipCard v-if="game.choices.some((c) => c.send)" id="partner" />
      <p v-if="game.leads.length" class="time">{{ t('play.leads', game.leadsLeft) }}. {{ t('play.leadsHint') }}</p>
      <button v-for="(c, i) in game.choices" :key="c.index + game.s.scene" type="button" class="choice" @click="emit('pick', c)">
        <kbd aria-hidden="true">{{ i + 1 }}</kbd>
        <span class="what">
          <strong v-if="c.lead" class="where">{{ t(`place.${c.lead}`) }}</strong>
          {{ c.index < 0 ? t('play.dead') : choiceText(game.s.scene, c.index) }}
        </span>
        <span v-if="c.check" class="odds"><b>{{ t(`skill.${c.check.skill}`) }}</b>{{ t('play.chance', { n: game.odds(c).chance }) }}</span>
        <span v-else-if="c.send" class="odds"><b>{{ t(`skill.${c.send.skill}`) }}</b>{{ t('play.chance', { n: game.sendOdds(c).chance }) }}</span>
        <span v-else-if="c.fx?.money" class="odds"><b>{{ c.fx.money > 0 ? '+' : '−' }}{{ money(c.fx.money) }}</b></span>
      </button>
    </nav>
  </article>
</template>

<script setup>
import { computed, defineAsyncComponent, nextTick, onMounted, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import {
  symOutlinedDirectionsWalk, symOutlinedFavorite, symOutlinedFingerprint, symOutlinedLocalFireDepartment, symOutlinedNewspaper, symOutlinedPayments, symOutlinedPerson, symOutlinedPersonOff, symOutlinedRecordVoiceOver, symOutlinedStar, symOutlinedStop, symOutlinedVpnKey, symOutlinedCasino
} from '@quasar/extras/material-symbols-outlined'
import PortraitBust from './PortraitBust.vue'
import TipCard from './TipCard.vue'
import { useFormat } from '@/composables/useFormat'
import { usePersonName, useStory } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'
import { useSettingsStore } from '@/stores/settings'
import { useVoice } from '@/composables/useVoice'
import { ART } from '@/story/art'
import { ENDINGS, OPENS_CASE_2 } from '@/story/scenes'

const SceneArt = defineAsyncComponent(() => import('./SceneArt.vue'))

const emit = defineEmits(['pick', 'notes'])
const { t, tm, locale } = useI18n()
const $q = useQuasar()
const voice = useVoice()
const game = useGameStore()
const settings = useSettingsStore()
const { title, hero, blocks, choiceText } = useStory()
const personName = usePersonName()
const { money } = useFormat()
const heading = ref(null)
const picture = computed(() => { const a = ART[game.s.scene]; return typeof a === 'object' ? a[game.s.trade] : a })

const endings = computed(() => ENDINGS[game.caseNo])
const endingNo = computed(() => endings.value.indexOf(game.s.ended) + 1)
const secondCase = computed(() => OPENS_CASE_2.includes(game.s.ended))

const readScene = () => voice.read([{ key: 'title', who: null, text: `${title.value}.` }, ...blocks.value])
function toggleVoice () {
  if (voice.reading.value) voice.stop()
  else if (voice.voice.value) readScene()
  else $q.notify({ message: t('voice.none'), color: 'secondary', timeout: 6000 })
}
const autoRead = () => { if (settings.voice && voice.voice.value) readScene() }
onMounted(autoRead)
watch(locale, voice.stop)

const echo = computed(() => {
  const e = game.s.echo
  return e && e.index >= 0 ? { text: choiceText(e.scene, e.index), roll: e.roll } : null
})

const signed = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`)
const changes = computed(() => game.s.changes.map((c) => {
  switch (c.type) {
    case 'clue': return { icon: symOutlinedFingerprint, tone: 'mark', text: t('change.clue', { name: t(`clue.${c.id}[0]`) }) }
    case 'loseClue': return { icon: symOutlinedFingerprint, tone: 'bad', text: t('change.loseClue', { name: t(`clue.${c.id}[0]`) }) }
    case 'item': return { icon: symOutlinedVpnKey, tone: 'mark', text: t('change.item', { name: t(`item.${c.id}`) }) }
    case 'money': return { icon: symOutlinedPayments, tone: c.n > 0 ? 'good' : '', text: `${c.n > 0 ? '+' : '−'}${money(c.n)}` }
    case 'hp': return { icon: symOutlinedFavorite, tone: c.n > 0 ? 'good' : 'bad', text: t('change.hp', { n: signed(c.n) }) }
    case 'luck': return { icon: symOutlinedCasino, tone: c.n > 0 ? 'good' : 'bad', text: t('change.luck', { n: signed(c.n) }) }
    case 'heat': return { icon: symOutlinedLocalFireDepartment, tone: c.n > 0 ? 'bad' : 'good', text: t('change.heat', { n: signed(c.n) }) }
    case 'point': return { icon: symOutlinedStar, tone: 'mark', text: t('change.point') }
    case 'trust': return { icon: c.n > 0 ? symOutlinedPerson : symOutlinedPersonOff, tone: c.n > 0 ? 'good' : 'bad', text: t(c.n > 0 ? 'change.up' : 'change.down', { name: personName(c.id) }) }
    case 'sent': return { icon: symOutlinedDirectionsWalk, tone: 'mark', text: t('change.sent', { name: hero.value.pfirst, place: t(`place.${c.id}`) }) }
    case 'paper': return { icon: symOutlinedNewspaper, tone: 'mark', text: t('paper.fresh') }
    default: return null
  }
}).filter(Boolean))

watch(blocks, (list) => game.meet(list.map((b) => b.who)), { immediate: true })
watch(() => [game.s.scene, game.s.log.length], async () => {
  voice.stop()
  await nextTick()
  window.scrollTo(0, 0)
  heading.value?.focus({ preventScroll: true })
  autoRead()
})
</script>

<style scoped lang="scss">
.story { --prose-size: 1.1875rem; max-width: 40rem; }
.size-0 { --prose-size: 1.0625rem; }
.size-2 { --prose-size: 1.375rem; }
h1 { font-size: clamp(2.75rem, 1.6rem + 3.4vw, 4.25rem); margin: 0 0 1.5rem; outline: none; hyphens: auto; }
h1 + .listen { margin: -.9rem 0 1.1rem -12px; min-height: 44px; padding: 4px 12px; font-size: 1.0625rem; font-weight: 600; color: var(--muted); &:hover { color: var(--mark); } }
.picture { margin: 0 0 1.5rem; aspect-ratio: 800 / 340; background: var(--surface); overflow: hidden; }
.spoken { box-shadow: -10px 0 0 var(--page), -14px 0 0 var(--taxi); }
.echo { color: var(--muted); margin-bottom: 1.25rem; line-height: 1.4; strong { display: block; } }
.good { color: var(--calm); } .bad { color: var(--alarm); } .mark { color: var(--mark); }

.prose, .line p, .note { font-family: var(--prose); font-size: var(--prose-size); line-height: 1.58; text-wrap: pretty; }
.prose { margin-bottom: 1.1em; }
.line { display: grid; grid-template-columns: 56px 1fr; gap: 0 16px; margin: 0 0 1.1rem; align-items: start;
  strong { display: block; font-size: 1.0625rem; line-height: 1.2; color: var(--mark); margin-bottom: 2px; }
  &.mine strong { color: var(--muted); }
}
.face { width: 56px; height: 56px; overflow: hidden; }
.note { margin: 0 0 1.4rem; padding: 18px 20px; background: var(--surface); border-top: 6px solid var(--trail); letter-spacing: .01em; }

.changes { margin: 1.75rem 0 0; display: grid; gap: 6px; font-weight: 600; li { display: flex; gap: 10px; align-items: center; } }

.choices { margin-top: 2rem; }
.time { color: var(--muted); padding-bottom: 12px; }
.choice {
  display: grid; grid-template-columns: auto 1fr auto; gap: 14px; align-items: center; width: calc(100% + 32px); margin: 0 -16px; padding: 15px 16px; min-height: 60px;
  text-align: left; background: none; border: 0; border-top: 1px solid var(--line); color: var(--text); cursor: pointer; font: 550 1.1875rem/1.3 var(--ui);
  &:last-child { border-bottom: 1px solid var(--line); }
  &:hover, &:focus-visible { background: var(--taxi); color: var(--taxi-ink); .odds, .odds b, kbd, .where { color: inherit; } }
}
kbd { display: none; font: 600 1rem/1 var(--ui); color: var(--muted); width: 1ch; }
@media (hover: hover) and (pointer: fine) { kbd { display: block; } }
@media (hover: none) { .choice { grid-template-columns: 1fr auto; } .choice:hover:not(:active) { background: none; color: var(--text); } }
.where { display: block; font: 800 1.5rem/1 var(--display); color: var(--mark); margin-bottom: 4px; }
.odds { text-align: right; color: var(--muted); font-size: 1rem; white-space: nowrap; b { display: block; color: var(--mark); font-weight: 700; } }

.ending { margin-top: 2.25rem; padding-top: 1.25rem; border-top: 6px solid var(--trail); display: grid; gap: 12px; p { color: var(--muted); } }
@media (max-width: 480px) { .story { --prose-size: 1.125rem; } .size-0 { --prose-size: 1rem; } .size-2 { --prose-size: 1.3125rem; } .line { grid-template-columns: 48px 1fr; gap: 0 12px; } .face { width: 48px; height: 48px; } }
</style>
