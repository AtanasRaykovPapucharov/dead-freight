import { watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'

/** Everything is synthesised with Web Audio, so there are no sound files to load. */
let ctx = null
let bed = null
let mood = 'rain'

const BEDS = {
  rain: { freq: 1900, q: 0.4, gain: 0.05 },
  snow: { freq: 420, q: 0.8, gain: 0.05 },
  fog: { freq: 300, q: 0.9, gain: 0.055 },
  smoke: { freq: 170, q: 0.6, gain: 0.05 }
}

function noise (seconds) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return buffer
}

function startBed () {
  const src = ctx.createBufferSource()
  src.buffer = noise(4)
  src.loop = true
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  const gain = ctx.createGain()
  gain.gain.value = 0
  const lfo = ctx.createOscillator()
  const depth = ctx.createGain()
  lfo.frequency.value = 0.09
  depth.gain.value = 0.014
  lfo.connect(depth).connect(gain.gain)
  src.connect(filter).connect(gain).connect(ctx.destination)
  src.start()
  lfo.start()
  bed = { filter, gain }
  tune()
}

function tune () {
  if (!bed) return
  const b = BEDS[mood] || BEDS.rain
  const t = ctx.currentTime
  bed.filter.frequency.setTargetAtTime(b.freq, t, 1.2)
  bed.filter.Q.setTargetAtTime(b.q, t, 1.2)
  bed.gain.gain.setTargetAtTime(b.gain, t, 1.2)
}

function knock (at, freq, volume) {
  const src = ctx.createBufferSource()
  src.buffer = noise(0.05)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = 3
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(volume, at)
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.05)
  src.connect(filter).connect(gain).connect(ctx.destination)
  src.start(at)
}

export function useSound () {
  const settings = useSettingsStore()

  const sync = () => {
    if (settings.sound) {
      ctx ??= new AudioContext()
      ctx.resume()
      if (!bed) startBed()
    } else ctx?.suspend()
  }

  return {
    /** Call once from the layout. Browsers allow sound only after the first touch. */
    install () {
      watch(() => settings.sound, sync)
      window.addEventListener('pointerdown', sync, { once: true })
    },
    setMood (m) { mood = m; tune() },
    dice () {
      if (!settings.sound || !ctx) return
      for (let i = 0; i < 9; i++) knock(ctx.currentTime + i * 0.07 + Math.random() * 0.04, 1500 + Math.random() * 1500, 0.35 - i * 0.03)
    }
  }
}
