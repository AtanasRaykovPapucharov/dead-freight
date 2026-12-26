<template>
  <!-- Two-ink portraits: one flat ground, one shadow, light from the right. -->
  <svg class="bust" viewBox="0 0 80 80" :style="{ '--ground': p.ground, '--skin': p.skin, '--hair': p.hair, '--coat': p.coat }" role="img" :aria-label="nameOf(who)">
    <rect width="80" height="80" fill="var(--ground)" />
    <path v-if="p.behind" :d="BEHIND[p.behind]" fill="var(--hair)" />
    <path d="M7 80C9 67 24 64 33 60h14c9 4 24 7 26 20z" fill="var(--coat)" />
    <path d="M34 50h12v13q-6 6-12 0z" :fill="INK" />
    <!-- head: all shadow first, then the lit half -->
    <path :d="p.wide ? 'M24 33C24 19 56 19 56 33l-1 13C54 54 47 60 40 60S26 54 25 46z' : 'M26 33C26 20 54 20 54 33l-1 11C52 52 45 59 40 59S28 52 27 44z'" :fill="INK" />
    <path :d="p.wide ? 'M41 23c9 0 14 4 14 11l-1 12c-1 8-8 13-13 13 1-5-2-7 1-10l-1-3 3-2-3-7z' : 'M41 23c8 0 12 4 12 11l-1 10c-1 7-7 14-11 14 1-5-2-7 1-10l-1-3 3-2-3-7z'" fill="var(--skin)" />
    <path d="M30 38h7" stroke="var(--skin)" stroke-width="1.6" opacity=".75" />
    <path d="M44 38q4-2 7 0" :stroke="INK" stroke-width="2.4" fill="none" />
    <path v-if="p.lips" d="M37 51q5-2 9 0q-4 4-9 0z" fill="var(--lipstick)" />
    <path v-else d="M41 51h6" :stroke="INK" stroke-width="1.8" />
    <path v-if="p.hairTop" :d="HAIR[p.hairTop]" fill="var(--hair)" />
    <template v-if="p.hat">
      <path :d="HATS[p.hat][0]" :fill="p.hatColor || INK" />
      <path v-if="HATS[p.hat][1]" :d="HATS[p.hat][1]" :fill="p.band || 'var(--coat)'" />
    </template>
    <template v-for="x in p.extra || []" :key="x">
      <g v-if="x === 'glasses'" fill="none" :stroke="p.metal || '#e9efe9'" stroke-width="1.5"><g stroke="#cfd9d6"><circle cx="33.5" cy="38" r="5" /><path d="M38.500 38h4M28.500 37l-2-1" /></g><circle cx="47.5" cy="38" r="5" /></g>
      <path v-else-if="x === 'moustache'" d="M33 48q7-4 14 0q-1 2-7 1q-6 1-7-1z" fill="var(--hair)" />
      <path v-else-if="x === 'beard'" d="M27 44q3 8 13 6q10 2 13-6q1 14-5 20q-8 8-16 0q-6-6-5-20z" fill="var(--hair)" />
      <path v-else-if="x === 'scarf'" d="M26 60q14 10 28 0l3 7q-8 5-14 5l3 8H34l1-9q-8 0-12-5z" fill="#e9efe9" />
      <path v-else-if="x === 'fur'" d="M17 66q4-8 10-6q4-4 8 0l5 8 5-8q4-4 8 0q6-2 10 6q2 6-4 7l-14 7H31l-10-7q-6-1-4-7z" fill="#a8552f" />
      <path v-else-if="x === 'collar'" d="M31 60l9 9 9-9 4 4-9 16h-8l-9-16z" fill="#e9efe9" />
      <path v-else-if="x === 'tie'" d="M38 68h4l2 12h-8z" :fill="p.tie || 'var(--lipstick)'" />
      <path v-else-if="x === 'bow'" d="M32 66l8 3 8-3v8l-8-3-8 3z" fill="var(--lipstick)" />
      <path v-else-if="x === 'cigarette'" d="M46 51l11 2v2l-11-2z" fill="#e9efe9" />
      <path v-else-if="x === 'pin'" d="M21.500 8.500L46 23.500L45 25L20.500 10z" fill="#e9efe9" />
      <g v-else-if="x === 'medals'" fill="var(--taxi)"><circle cx="56" cy="71" r="2.500" /><circle cx="62" cy="73" r="2.500" /><circle cx="59" cy="77" r="2" /></g>
      <circle v-else-if="x === 'earring'" cx="52.500" cy="47.500" r="2.200" fill="var(--taxi)" />
      <path v-else-if="x === 'press'" d="M43.500 13l9 2.500-2.500 9.500-9-2.500z" fill="#e9efe9" />
      <g v-else-if="x === 'umbrella'"><path d="M61 80V46q0-6 5-6t5 5" fill="none" stroke="#e9efe9" stroke-width="2.400" /><path d="M55 69q0-4 4-4h6q3 0 3 3t-3 3q3 0 3 3t-3 3h-10z" fill="var(--skin)" /></g>
    </template>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { usePersonName } from '@/composables/useStory'
import { useGameStore } from '@/stores/game'

const props = defineProps({ who: { type: String, required: true }, trade: { type: String, default: '' } })
const nameOf = usePersonName()
const game = useGameStore()

const INK = '#0c1c24'
const HATS = {
  fedora: ['M14 30C22 23 26 24 28 23C28 9 33 9 40 12C47 9 52 9 52 23C55 24 60 24 66 30C56 35 24 35 14 30Z', 'M28 20q12 4 24 0v5q-12 4-24 0z'],
  cap: ['M24 28C22 14 36 11 46 13C56 14 58 22 57 27L66 31C58 33 34 32 24 30Z', null],
  beret: ['M20 26C18 12 34 6 48 9C62 11 64 24 56 27C46 24 32 25 20 26Z', null],
  knit: ['M25 30C24 10 56 10 55 30Z', 'M24 26h32v6H24z'],
  driver: ['M22 24C22 12 58 12 58 24L55 29H25Z', 'M25 27h30l5 5q-20 3-36 0z']
}
const HAIR = {
  waves: 'M25 42C19 22 30 15 41 16C54 15 61 24 55 44C54 36 53 30 47 27C40 31 31 28 28 33C27 37 27 40 25 42Z',
  updo: 'M26 36C20 16 34 7 44 10C58 10 60 26 54 36C53 29 48 26 42 26C36 26 29 28 26 36Z',
  parted: 'M26 35C24 20 32 15 41 16C52 15 56 23 54 35C53 29 51 26 46 25C39 27 32 25 29 27Z',
  short: 'M25 38C21 20 33 14 42 15C55 15 58 26 55 38C54 31 52 27 48 25L44 28L40 24L34 28L30 26C28 29 27 33 25 38Z',
  slick: 'M25 39C20 14 60 14 55 39C54 32 52 28 47 26C41 29 33 28 29 30C27 33 26 36 25 39Z'
}
const BEHIND = {
  long: 'M22 60C16 34 22 16 40 16S64 34 58 60C52 66 28 66 22 60Z',
  // both overlap the hair on the head, so the knot never hangs in the air
  bun: 'M23 17a9.500 9.500 0 1 0 19 0a9.500 9.500 0 1 0-19 0Z',
  knot: 'M38 18a10 9 0 1 1 18 4z'
}

const CAST = {
  pi: { ground: '#ebc04a', skin: '#e7c3a0', hair: '#2a1d17', coat: '#8b7350', hat: 'fedora', hatColor: '#4d3f30', band: INK, extra: ['collar', 'tie'], tie: '#17313d' },
  rep: { ground: '#ebc04a', skin: '#e7c3a0', hair: '#5b3a22', coat: '#2f5a6b', hat: 'fedora', hatColor: '#5d6f74', band: INK, extra: ['press', 'collar', 'tie', 'glasses'], metal: INK },
  vivian: { ground: '#b8324a', skin: '#f0d3bb', hair: '#1a1416', coat: INK, behind: 'long', hairTop: 'waves', lips: true, extra: ['fur'] },
  ruby: { ground: '#1f5946', skin: '#f0cfb4', hair: '#b4482c', coat: '#0f3a2c', hairTop: 'updo', behind: 'knot', lips: true, extra: ['earring'] },
  brannigan: { ground: '#5d7a84', skin: '#dfb496', hair: '#777', coat: '#8f8468', hat: 'fedora', hatColor: '#3b4b52', band: INK, wide: true, extra: ['collar', 'tie'], tie: '#3b4b52' },
  lena: { ground: '#7fa9b5', skin: '#efcfb4', hair: '#231815', coat: '#24404c', behind: 'bun', hairTop: 'slick', lips: true, extra: ['pin', 'collar'] },
  hattie: { ground: '#d9883e', skin: '#edcbb0', hair: '#c9d0cf', coat: '#28333a', hairTop: 'short', extra: ['cigarette', 'collar'] },
  gus: { ground: '#48707e', skin: '#d8a883', hair: '#dfe3e0', coat: '#22343c', hat: 'knit', hatColor: '#8c3b2f', band: '#6f2c22', wide: true, extra: ['moustache'] },
  dutch: { ground: '#8e2438', skin: '#d9a584', hair: '#3a2a20', coat: '#1a2a32', hat: 'cap', hatColor: '#2e2a26', wide: true, extra: ['scarf'] },
  thorne: { ground: '#a9b6b7', skin: '#e9d2c0', hair: '#4e5a5e', coat: '#5d6a6e', hairTop: 'slick', extra: ['collar', 'tie', 'glasses', 'umbrella'], tie: INK, metal: '#f3f6f3' },
  crane: { ground: '#94a77f', skin: '#f0d6c0', hair: '#c39a55', coat: '#1d2b33', hairTop: 'parted', extra: ['collar', 'bow'] },
  sandor: { ground: '#7a5a86', skin: '#ddb08c', hair: '#201815', coat: '#1f1a2a', hairTop: 'slick', extra: ['moustache', 'collar', 'medals'] },
  haldane: { ground: '#dfe6e3', skin: '#efcbb0', hair: '#aeb7b8', coat: '#23465a', hairTop: 'parted', wide: true, extra: ['collar', 'tie'] },
  abel: { ground: '#c7a7a2', skin: '#efd2bd', hair: '#8b8078', coat: '#4a4f63', behind: 'bun', hairTop: 'slick', extra: ['glasses', 'collar'], metal: INK },
  walt: { ground: '#c98f3d', skin: '#ecc7a8', hair: '#d6dad6', coat: '#5a2f38', hairTop: 'parted', extra: ['collar', 'bow'] },
  ozzie: { ground: '#6f8f86', skin: '#8a5a3c', hair: '#c9cfcb', coat: '#3a4a45', hairTop: 'short', extra: ['glasses', 'moustache'], metal: '#e9efe9' },
  grey: { ground: '#8b8f95', skin: '#ecd3c2', hair: '#6a6f73', coat: '#2a3036', hairTop: 'slick', extra: ['collar', 'tie'], tie: '#5a6166' },
  mina: { ground: '#86a7c4', skin: '#f3d3ba', hair: '#4a2c1c', coat: '#3b5f8c', behind: 'long', hairTop: 'waves', hat: 'beret', hatColor: '#c23a52', extra: [] },
  fein: { ground: '#7d5aa6', skin: '#ead0bb', hair: '#e8ecea', coat: '#33343f', hairTop: 'slick', extra: ['beard', 'glasses'], metal: INK },
  hayes: { ground: '#b7c08a', skin: '#edd0bb', hair: '#e3e6e4', coat: '#4c3d55', behind: 'bun', hairTop: 'slick', lips: true, extra: ['collar', 'earring'] },
  judge: { ground: '#40566a', skin: '#e9cbb4', hair: '#b9bfbf', coat: '#0c1c24', hairTop: 'short', extra: ['glasses', 'collar'], metal: '#e9efe9' },
  dot: { ground: '#d8a24a', skin: '#ecc9ae', hair: '#8a4b2a', coat: '#3c6f7a', hairTop: 'waves', lips: true, extra: ['collar'] },
  fitz: { ground: '#b9cfcf', skin: '#e6bd9f', hair: '#a4552c', coat: '#eef2ef', hairTop: 'short', extra: [] },
  driver: { ground: '#37505a', skin: '#d3a37f', hair: '#222', coat: '#15242b', hat: 'driver', hatColor: '#0f1b21', band: '#2a3d45', wide: true, extra: ['collar'] },
  voice: { ground: '#5b6d72', skin: '#5b6d72', hair: INK, coat: INK, hat: 'fedora', band: INK, extra: [] }
}
const mine = computed(() => props.trade || game.s?.trade || 'pi')
const p = computed(() => {
  if (props.who === 'me') return CAST[mine.value]
  if (props.who === 'partner') return { ...CAST[mine.value === 'pi' ? 'rep' : 'pi'], ground: '#93b7ae' }
  return CAST[props.who] || CAST.voice
})
</script>

<style scoped>
.bust { display: block; width: 100%; height: 100%; }
</style>
