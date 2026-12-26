<template>
  <div
    ref="box" class="city" :class="{ live: interactive }" role="group" :aria-label="t('map.label')"
    @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @wheel="wheel"
  >
    <svg :viewBox="viewBox" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect x="-600" y="-600" width="2400" height="2400" fill="var(--water)" />
      <path v-for="n in FAR" :key="n" :d="ny.land[n]" fill="var(--land-far)" />
      <path v-for="n in NEAR" :key="n" :d="ny.land[n]" class="land" />
      <path :d="ny.park" fill="var(--park)" />
      <g fill="none" stroke="var(--street)">
        <path v-if="k > 1.6" :d="ny.streets" class="thin" />
        <path :d="ny.avenues" class="thin" />
        <path :d="ny.broadway" class="road" />
        <path :d="ny.roads" class="road" />
      </g>
      <path :d="ny.bridges" class="bridge" />
      <path v-if="trail" :d="trail" class="trail" />

      <g v-for="l in labels" :key="l.id" :transform="at(l.p)" class="label" :class="l.kind">
        <text text-anchor="middle" :transform="l.r ? `rotate(${l.r})` : null">{{ t(`borough.${l.id}`) }}</text>
      </g>

      <g v-for="id in leads" :key="'l' + id" :transform="at(ny.points[id])" class="spot open"><circle r="6" /></g>
      <g v-for="id in places" :key="id" :transform="at(ny.points[id])" class="spot"><circle r="4" /></g>
      <g v-if="mate" :transform="at(ny.points[mate])" class="mate"><circle r="11" /><path d="M-8 1.500q3-2 4-2q0-5 4-4q4-1 4 4q1 0 4 2q-8 2.500-16 0z" /></g>
    </svg>

    <svg v-if="here" class="hero" viewBox="-20 -45 40 60" :style="{ transform: `translate(${here.x - 20}px, ${here.y - 45}px)` }" aria-hidden="true">
      <circle class="pulse" r="13" />
      <path d="M0 0C-3-9-14-14-14-25a14 14 0 1 1 28 0C14-14 3-9 0 0Z" />
      <path class="hat" d="M-10-23q4-2.500 5-2.500q0-6 5-5q5-1 5 5q1 0 5 2.500q-10 3-20 0z" />
    </svg>

    <button
      v-for="lead in visibleLeads" :key="lead.id" type="button" class="pin" :class="{ on: lead.id === selected, left: lead.left }"
      :style="{ left: lead.x + 'px', top: lead.y + lead.dy + 'px' }" @click.stop="emit('pick', lead.id)" @pointerdown.stop
    >{{ t(`place.${lead.id}`) }}</button>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ny from '@/data/newyork.json'

const props = defineProps({
  loc: { type: String, default: null },
  route: { type: Array, default: () => [] },
  leads: { type: Array, default: () => [] },
  selected: { type: String, default: null },
  mate: { type: String, default: null }, // where the partner is
  interactive: Boolean,
  zoom: { type: Number, default: 3 }, // screen pixels per map unit
  inset: { type: Number, default: 0 } // pixels at the bottom that are covered by a caption
})
const emit = defineEmits(['pick'])
const { t } = useI18n()

const FAR = ['New Jersey', 'Upstate']
const NEAR = ['Staten Island', 'Queens', 'Brooklyn', 'Manhattan', 'Bronx']
const LABELS = [
  { id: 'manhattan', p: [533, 345], r: -61 }, { id: 'brooklyn', p: [548, 700] }, { id: 'queens', p: [760, 520] }, { id: 'bronx', p: [680, 215] },
  { id: 'staten', p: [215, 880] }, { id: 'jersey', p: [330, 380] },
  { id: 'hudson', p: [462, 385], r: -61, kind: 'river' }, { id: 'east', p: [537, 492], r: -78, kind: 'river' }, { id: 'bay', p: [392, 650], kind: 'river' }
]

const box = ref(null)
const size = reactive({ w: 400, h: 300 })
const cam = reactive({ x: 490, y: 480, k: 2 })
const k = computed(() => cam.k)

const viewBox = computed(() => `${cam.x - size.w / 2 / cam.k} ${cam.y - size.h / 2 / cam.k} ${size.w / cam.k} ${size.h / cam.k}`)
const at = (p) => `translate(${p[0]} ${p[1]}) scale(${1 / cam.k})`
const labels = computed(() => LABELS.filter((l) => l.kind !== 'river' || cam.k > 1.7))
const places = computed(() => [...new Set(props.route)].filter((id) => id !== props.loc))
const trail = computed(() => {
  const pts = props.route.map((id) => ny.points[id])
  if (pts.length < 2) return ''
  const drawn = new Set()
  return pts.slice(1).reduce((d, b, i) => {
    const a = pts[i]
    const key = [props.route[i], props.route[i + 1]].sort().join()
    if (drawn.has(key)) return d
    drawn.add(key)
    const bend = 0.14
    return `${d}M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2 + (b[1] - a[1]) * bend} ${(a[1] + b[1]) / 2 - (b[0] - a[0]) * bend} ${b[0]} ${b[1]}`
  }, '')
})
const screen = (id) => ({ x: (ny.points[id][0] - cam.x) * cam.k + size.w / 2, y: (ny.points[id][1] - cam.y) * cam.k + size.h / 2 })
const here = computed(() => props.loc && screen(props.loc))
/** Tags sit beside their dot and step down when they would cover a neighbour or the hero. */
const visibleLeads = computed(() => {
  const taken = []
  if (props.loc) {
    const h = screen(props.loc)
    taken.push({ l: h.x - 16, r: h.x + 16, t: h.y - 42, b: h.y })
  }
  return props.leads.map((id) => ({ id, ...screen(id) })).sort((a, b) => a.y - b.y).map((p) => {
    const width = t(`place.${p.id}`).length * 8.4 + 24
    const left = p.x + 14 + width > size.w - 8
    const l = left ? p.x - 14 - width : p.x + 14
    let y = p.y
    const hit = () => taken.find((o) => l < o.r && l + width > o.l && y - 20 < o.b && y + 20 > o.t)
    for (let o = hit(), n = 0; o && n < 12; o = hit(), n++) y = o.b + 21
    taken.push({ l, r: l + width, t: y - 19, b: y + 19 })
    return { ...p, left, dy: y - p.y }
  })
})

const MIN = 0.55
const MAX = 9
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
let raf = 0

function flyTo (x, y, zoom, ms = 1100) {
  cancelAnimationFrame(raf)
  const from = { x: cam.x, y: cam.y, k: cam.k }
  if (still() || ms === 0) return Object.assign(cam, { x, y, k: zoom })
  const far = Math.hypot(x - from.x, y - from.y)
  const dip = clamp(far / 500, 0, 0.55) // pull back on long rides
  const start = performance.now()
  const step = (now) => {
    const p = Math.min(1, (now - start) / ms)
    const e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2
    cam.x = from.x + (x - from.x) * e
    cam.y = from.y + (y - from.y) * e
    cam.k = (from.k + (zoom - from.k) * e) * (1 - dip * Math.sin(Math.PI * p))
    if (p < 1) raf = requestAnimationFrame(step)
  }
  raf = requestAnimationFrame(step)
}
function center (ms) {
  if (!props.loc) return
  const [x, y] = ny.points[props.loc]
  flyTo(x, y + props.inset / 2 / props.zoom, props.zoom, ms)
}
/** Frame the hero together with every open lead. */
function fit (ms) {
  if (!props.leads.length) return center(ms)
  const pts = [props.loc, props.mate, ...props.leads].filter(Boolean).map((id) => ny.points[id])
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const w = Math.max(...xs) - Math.min(...xs)
  const h = Math.max(...ys) - Math.min(...ys)
  const zoom = clamp(Math.min((size.w - 230) / (w || 1), (size.h - props.inset - 100) / (h || 1)), MIN, 4)
  flyTo((Math.min(...xs) + Math.max(...xs)) / 2 + 55 / zoom, (Math.min(...ys) + Math.max(...ys)) / 2 + (props.inset / 2 - 18) / zoom, zoom, ms)
}
function zoomBy (f, cx = size.w / 2, cy = size.h / 2) {
  cancelAnimationFrame(raf)
  const next = clamp(cam.k * f, MIN, MAX)
  const dx = cx - size.w / 2
  const dy = cy - size.h / 2
  cam.x = clamp(cam.x + dx / cam.k - dx / next, 0, 1000)
  cam.y = clamp(cam.y + dy / cam.k - dy / next, 0, 1060)
  cam.k = next
}

/* dragging, pinching, wheel */
const fingers = new Map()
function down (e) {
  if (!props.interactive) return
  cancelAnimationFrame(raf)
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  box.value.setPointerCapture(e.pointerId)
}
function move (e) {
  const f = fingers.get(e.pointerId)
  if (!f) return
  const others = [...fingers.entries()].filter(([id]) => id !== e.pointerId).map(([, v]) => v)
  if (others.length) {
    const o = others[0]
    const r = box.value.getBoundingClientRect()
    const before = Math.hypot(f.x - o.x, f.y - o.y)
    const after = Math.hypot(e.clientX - o.x, e.clientY - o.y)
    if (before > 0) zoomBy(after / before, (e.clientX + o.x) / 2 - r.left, (e.clientY + o.y) / 2 - r.top)
  } else {
    cam.x = clamp(cam.x - (e.clientX - f.x) / cam.k, 0, 1000)
    cam.y = clamp(cam.y - (e.clientY - f.y) / cam.k, 0, 1060)
  }
  f.x = e.clientX
  f.y = e.clientY
}
function up (e) { fingers.delete(e.pointerId) }
function wheel (e) {
  if (!props.interactive) return
  e.preventDefault()
  const r = box.value.getBoundingClientRect()
  zoomBy(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top)
}

const reframe = (ms) => (props.leads.length && props.interactive ? fit(ms) : center(ms))
let observer
onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    if (!width || !height) return
    const first = size.w !== width || size.h !== height
    size.w = width
    size.h = height
    if (first) reframe(0)
  })
  observer.observe(box.value)
})
onBeforeUnmount(() => { observer.disconnect(); cancelAnimationFrame(raf) })
watch(() => [props.loc, props.leads.join()], () => reframe(1200))
defineExpose({ center: () => center(700), zoomBy })
</script>

<style scoped lang="scss">
.city { position: relative; overflow: hidden; width: 100%; height: 100%; background: var(--water); user-select: none; }
.city.live { touch-action: none; cursor: grab; &:active { cursor: grabbing; } }
svg { width: 100%; height: 100%; display: block; }
.hero { position: absolute; left: 0; top: 0; width: 40px; height: 60px; overflow: visible; will-change: transform; pointer-events: none; }
.land { fill: var(--land); stroke: var(--street); stroke-width: 1px; vector-effect: non-scaling-stroke; }
.thin { stroke-width: .7px; vector-effect: non-scaling-stroke; }
.road { stroke-width: 2.2px; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
.bridge { fill: none; stroke: var(--muted); stroke-width: 2.5px; vector-effect: non-scaling-stroke; }
.trail { fill: none; stroke: var(--trail); stroke-width: 2.5px; stroke-dasharray: 7 6; vector-effect: non-scaling-stroke; }
.label text { font: 600 17px var(--ui); fill: var(--muted); paint-order: stroke; stroke: var(--land); stroke-width: 3px; }
.label.river text { font: italic 500 15px var(--prose); stroke: var(--water); }
.spot circle { fill: var(--trail); stroke: var(--page); stroke-width: 1.5; }
.spot.open circle { fill: var(--taxi); stroke: var(--taxi-ink); }
.mate { circle { fill: #93b7ae; stroke: var(--taxi-ink); stroke-width: 1.5; } path { fill: var(--taxi-ink); } }
.hero path { fill: var(--taxi); stroke: var(--taxi-ink); stroke-width: 1.5; }
.hero .hat { fill: var(--taxi-ink); stroke: none; }
.pulse { fill: var(--taxi); opacity: .35; transform-box: fill-box; transform-origin: center; animation: pulse 2.8s ease-out infinite; }
@keyframes pulse { from { transform: scale(.3); opacity: .55; } 70%, to { transform: scale(1.8); opacity: 0; } }
.pin {
  position: absolute; transform: translate(14px, -50%); border: 0; cursor: pointer; padding: 7px 11px; min-height: 36px; white-space: nowrap;
  font: 700 1rem/1.1 var(--ui); background: var(--page); color: var(--text); box-shadow: inset 0 0 0 2px var(--trail);
  &.left { transform: translate(calc(-100% - 14px), -50%); }
  &::after { content: ''; position: absolute; inset: -4px; }
  &:hover, &.on { background: var(--taxi); color: var(--taxi-ink); box-shadow: none; }
}
</style>
