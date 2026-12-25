import { watch } from 'vue'
import { useSettingsStore } from '@/stores/settings'

/** One mixer for the whole app: music, place sounds and dice, with a limiter at the end. */
let ctx = null
let mix = null
let place = 'office'
let timer = 0
let talking = false

async function build () {
  const [{ Band, Foley, Air }, { PLACES, COVER }] = await Promise.all([import('@/audio/score'), import('@/audio/places')])
  if (mix) return
  const limiter = ctx.createDynamicsCompressor()
  limiter.threshold.value = -14
  limiter.ratio.value = 8
  const master = ctx.createGain()
  const music = ctx.createGain()
  const world = ctx.createGain()
  music.connect(master)
  world.connect(master)
  master.connect(limiter).connect(ctx.destination)
  mix = { master, music, world, band: new Band(ctx, music), foley: new Foley(ctx, world), air: new Air(ctx, world), bar: 0, next: {}, at: (id) => PLACES[id] || COVER }
}

export function useSound () {
  const settings = useSettingsStore()

  const levels = () => {
    if (!mix) return
    const t = ctx.currentTime
    const v = settings.volume / 100
    mix.master.gain.setTargetAtTime(v * v * 1.6 * (talking ? 0.3 : 1), t, 0.25)
    mix.music.gain.setTargetAtTime(settings.music ? 1.7 : 0, t, 0.4)
    mix.world.gain.setTargetAtTime(settings.sound ? 4.5 : 0, t, 0.4)
  }

  /** Looks a second ahead and writes whatever has to sound by then. */
  const tick = () => {
    const now = ctx.currentTime
    const here = mix.at(place)
    if (settings.music) {
      if (mix.bar < now) mix.bar = now + 0.1
      while (mix.bar < now + 1) mix.bar += mix.band.play(mix.bar, here.band)
    }
    if (settings.sound) {
      for (const [what, min, max] of here.things) {
        const due = mix.next[what]
        if (due === undefined || due < now - 2) mix.next[what] = now + (max === min ? min : Math.random() * max)
        while (mix.next[what] < now + 1) {
          mix.foley.make(what, mix.next[what])
          mix.next[what] += min + Math.random() * (max - min)
        }
      }
    }
  }

  const sync = async () => {
    if (!settings.music && !settings.sound) {
      clearInterval(timer)
      timer = 0
      if (mix) { levels(); setTimeout(() => { if (!timer) ctx.suspend() }, 900) }
      return
    }
    ctx ??= new AudioContext()
    ctx.resume()
    await build()
    levels()
    mix.air.tune(mix.at(place).air)
    if (!timer) timer = setInterval(tick, 250)
  }

  return {
    /** Call once from the layout. Browsers allow sound only after the first touch. */
    install () {
      watch(() => [settings.music, settings.sound], sync)
      watch(() => settings.volume, levels)
      window.addEventListener('pointerdown', sync, { once: true })
      document.addEventListener('visibilitychange', () => {
        if (!ctx || !timer) return
        if (document.hidden) ctx.suspend()
        else ctx.resume()
      })
    },
    setPlace (id) {
      if (!id || id === place) return
      place = id
      if (mix) { mix.next = {}; mix.air.tune(mix.at(id).air) }
    },
    /** Turn everything down while a voice is reading. */
    duck (on) { talking = on; levels() },
    dice () {
      if (!settings.sound || !mix) return
      for (let i = 0; i < 9; i++) mix.foley.hiss(ctx.currentTime + i * 0.07 + Math.random() * 0.04, 0.05, 0.1 - i * 0.008, 1500 + Math.random() * 1500, 3)
    }
  }
}
