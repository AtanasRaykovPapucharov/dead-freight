/**
 * A small trio and a foley artist, both synthesised. Nothing is sampled, so nothing has to be downloaded.
 * Works on any BaseAudioContext, which lets it be rendered and measured offline.
 */
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)
const pick = (list) => list[Math.floor(Math.random() * list.length)]
const between = (a, b) => a + Math.random() * (b - a)

/** Minor-key changes, one chord per bar: [root above D2, chord tones]. */
const m7 = [0, 3, 7, 10]
const dom = [0, 4, 7, 10]
const half = [0, 3, 6, 10]
const CHANGES = [
  [[0, m7], [0, m7], [5, m7], [5, m7], [0, m7], [0, m7], [2, half], [7, dom]],
  [[0, m7], [10, dom], [8, dom], [7, dom], [0, m7], [5, m7], [2, half], [7, dom]]
]
const BLUES = [0, 3, 5, 6, 7, 10, 12]

export function noiseBuffer (ctx, seconds) {
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return buffer
}

function room (ctx, seconds) {
  const buffer = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate)
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 2.6
  }
  const node = ctx.createConvolver()
  node.buffer = buffer
  return node
}

class Player {
  constructor (ctx, out) {
    this.ctx = ctx
    this.dry = ctx.createGain()
    this.wet = ctx.createGain()
    this.wet.gain.value = 0.35
    const hall = room(ctx, 2.2)
    this.dry.connect(out)
    this.wet.connect(hall).connect(out)
    this.noise = noiseBuffer(ctx, 2)
  }

  tone (at, freq, length, volume, { type = 'sine', attack = 0.005, cut = 0, bend = 0, wet = 1, vibrato = 0 } = {}) {
    const { ctx } = this
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(freq * (bend ? 2 ** (bend / 12) : 1), at)
    if (bend) osc.frequency.exponentialRampToValueAtTime(freq, at + Math.min(0.18, length / 2))
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(volume, at + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    let node = osc
    if (cut) {
      const f = ctx.createBiquadFilter()
      f.type = 'lowpass'
      f.frequency.value = cut
      node = osc.connect(f)
    }
    if (vibrato) {
      const lfo = ctx.createOscillator()
      const depth = ctx.createGain()
      lfo.frequency.value = 5.2
      depth.gain.setValueAtTime(0, at)
      depth.gain.linearRampToValueAtTime(freq * vibrato, at + length * 0.6)
      lfo.connect(depth).connect(osc.frequency)
      lfo.start(at)
      lfo.stop(at + length)
    }
    node.connect(gain)
    gain.connect(this.dry)
    if (wet) gain.connect(this.wet)
    osc.start(at)
    osc.stop(at + length + 0.05)
  }

  hiss (at, length, volume, freq, q = 1, { type = 'bandpass', attack = 0.004, wet = 0.4, to = 0 } = {}) {
    const { ctx } = this
    const src = ctx.createBufferSource()
    src.buffer = this.noise
    src.loop = true
    const f = ctx.createBiquadFilter()
    f.type = type
    f.frequency.setValueAtTime(freq, at)
    if (to) f.frequency.exponentialRampToValueAtTime(to, at + length)
    f.Q.value = q
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.linearRampToValueAtTime(volume, at + attack)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
    src.connect(f).connect(gain)
    gain.connect(this.dry)
    if (wet) gain.connect(this.wet)
    src.start(at, Math.random())
    src.stop(at + length + 0.05)
  }
}

export class Band extends Player {
  constructor (ctx, out) {
    super(ctx, out)
    this.bar = 0
    this.song = pick(CHANGES)
  }

  /** Writes one bar starting at `at` and returns its length in seconds. */
  play (at, { tempo, key, bass, brushes, vibes, horn }) {
    const beat = 60 / tempo
    const swing = beat * 0.66
    const [root, tones] = this.song[this.bar % this.song.length]
    const next = this.song[(this.bar + 1) % this.song.length][0]
    const low = 38 + key

    if (bass) {
      const line = [root, root + pick(tones.slice(1)), root + pick([7, tones[1], 12]), next + pick([1, -1])]
      line.forEach((n, i) => {
        if (i && bass < 1 && Math.random() > bass) return
        const f = hz(low + (n > 12 ? n - 12 : n))
        const t = at + i * beat + between(0, 0.012)
        this.tone(t, f, beat * 0.95, 0.2, { type: 'triangle', cut: 520, wet: 0 })
        this.tone(t, f, beat * 0.7, 0.13, { wet: 0 })
        this.hiss(t, 0.03, 0.02, 900, 2, { wet: 0 }) // the finger leaving the string
      })
    }
    if (brushes) {
      for (let i = 0; i < 4; i++) {
        const t = at + i * beat
        this.hiss(t, beat * 0.9, (i % 2 ? 0.02 : 0.012) * brushes, 3200, 0.5, { attack: beat * 0.25, to: 5200 })
        if (i % 2) this.hiss(t, 0.09, 0.035 * brushes, 6800, 0.8)
        if (Math.random() < 0.5 * brushes) this.hiss(t + swing, 0.05, 0.02 * brushes, 7600, 1)
      }
    }
    if (Math.random() < vibes) {
      const t = at + pick([0, swing, beat * 2, beat * 2 + swing])
      const chord = [tones[1], tones[3], 14, tones[2] + 12]
      chord.forEach((n, i) => {
        const f = hz(low + 12 + root + n - (root + n > 19 ? 12 : 0) + 12)
        this.tone(t + i * 0.014, f, beat * 3.4, 0.05, { attack: 0.004 })
        this.tone(t + i * 0.014, f * 3.98, 0.35, 0.012) // the mallet
      })
    }
    if (Math.random() < horn) {
      let t = at + pick([beat, beat + swing, beat * 2])
      for (let i = 0, n = 2 + Math.floor(Math.random() * 3); i < n && t < at + beat * 4; i++) {
        const length = pick([swing, beat, beat * 1.6])
        this.tone(t, hz(low + 24 + pick(BLUES)), length * 1.25, 0.032, { type: 'sawtooth', cut: 1150, attack: 0.04, bend: pick([0, 0, -1]), vibrato: 0.009 })
        t += length
      }
    }
    this.bar++
    if (this.bar % 16 === 0) this.song = pick(CHANGES)
    return beat * 4
  }
}

export class Foley extends Player {
  make (what, t) { this[what]?.(t) }

  clock (t) { const tick = (this.tock = !this.tock); this.hiss(t, 0.025, 0.05, tick ? 2600 : 2000, 6) }
  drip (t) { this.tone(t, between(900, 1500), 0.12, 0.06, { bend: -7 }); this.tone(t + 0.09, between(1500, 2100), 0.08, 0.025, { bend: -5 }) }
  siren (t) { for (let i = 0; i < 3; i++) this.tone(t + i * 1.4, 520, 1.5, 0.008, { attack: 0.5, bend: -6, cut: 900 }) }
  phone (t) { for (let i = 0; i < 24; i++) this.tone(t + i * 0.045, i % 2 ? 1180 : 1010, 0.05, 0.014) }
  teletype (t) { for (let i = 0, n = 8 + Math.random() * 18, at = t; i < n; i++, at += between(0.06, 0.12)) this.hiss(at, 0.02, between(0.02, 0.045), between(2200, 3400), 4) }
  glass (t) { this.tone(t, between(2300, 3300), 0.7, 0.014); this.tone(t + 0.02, between(3900, 5200), 0.4, 0.007) }
  flag (t) { for (let i = 0; i < 4; i++) this.hiss(t + i * between(0.1, 0.2), 0.12, 0.03, 500, 1, { to: 900 }) }
  crackle (t) { this.hiss(t, 0.018, between(0.03, 0.09), between(1200, 4200), 3) }
  train (t) { this.hiss(t, 6, 0.09, 90, 1.2, { attack: 2.4 }); for (let i = 0; i < 6; i++) this.hiss(t + 1 + i * 0.62, 0.08, 0.04, 220, 3) }
  steps (t) { for (let i = 0; i < 5; i++) this.hiss(t + i * 0.52, 0.05, 0.05 - i * 0.007, 420, 3) }
  trumpet (t) { [0, 2, 3, 5, 7, 8, 10, 12].slice(0, pick([5, 8])).forEach((n, i) => this.tone(t + i * 0.3, hz(62 + n), 0.32, 0.011, { type: 'sawtooth', cut: 800, attack: 0.03 })) }
  organ (t) { [0, 4, 7, 12, 7, 4].forEach((n, i) => this.tone(t + i * 0.42, hz(72 + n) * between(0.985, 1.012), 0.46, 0.012, { type: 'square', cut: 1300, attack: 0.03 })) }
  gull (t) { for (let i = 0, n = pick([2, 3, 4]); i < n; i++) this.tone(t + i * 0.34, between(1100, 1350), 0.3, 0.012, { type: 'triangle', bend: 5, attack: 0.04 }) }
  sparrow (t) { for (let i = 0; i < 4; i++) this.tone(t + i * 0.11, between(3400, 4400), 0.07, 0.01, { bend: 4 }) }
  horn (t) { this.tone(t, 87, 2.8, 0.09, { type: 'sawtooth', cut: 260, attack: 0.35 }); this.tone(t, 131, 2.8, 0.05, { type: 'sawtooth', cut: 300, attack: 0.35 }) }
  whistle (t) { [[0, 0.5], [0.8, 0.5], [1.6, 1.8]].forEach(([d, l]) => this.tone(t + d, 233, l, 0.045, { type: 'sawtooth', cut: 620, attack: 0.05 })) }
  water (t) { this.hiss(t, 1.7, 0.06, 420, 0.8, { attack: 0.6, to: 240 }) }
  engine (t) { this.tone(t, 74, 7, 0.06, { type: 'sawtooth', cut: 220, attack: 3 }); this.tone(t, 75.5, 7, 0.06, { type: 'sawtooth', cut: 220, attack: 3 }) }
  static (t) { this.hiss(t, 0.7, 0.014, 2600, 0.6, { attack: 0.2, to: 900 }) }
  pen (t) { for (let i = 0; i < 6; i++) this.hiss(t + i * between(0.12, 0.2), 0.1, 0.014, between(3600, 5200), 2) }
  door (t) { this.hiss(t, 0.5, 0.16, 110, 1.6); this.tone(t, 146, 0.9, 0.04, { type: 'triangle' }) }
}

/** The steady air of a place. */
export class Air {
  constructor (ctx, out) {
    this.ctx = ctx
    this.src = ctx.createBufferSource()
    this.src.buffer = noiseBuffer(ctx, 5)
    this.src.loop = true
    this.filter = ctx.createBiquadFilter()
    this.filter.type = 'bandpass'
    this.gain = ctx.createGain()
    this.gain.gain.value = 0
    this.src.connect(this.filter).connect(this.gain).connect(out)
    this.src.start()
  }

  tune ([freq, q, volume], glide = 1.2) {
    const t = this.ctx.currentTime
    this.filter.frequency.setTargetAtTime(freq, t, glide)
    this.filter.Q.setTargetAtTime(q, t, glide)
    this.gain.gain.setTargetAtTime(volume, t, glide)
  }
}
