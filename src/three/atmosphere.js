import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, InstancedMesh, LineBasicMaterial,
  LineSegments, MeshBasicMaterial, NormalBlending, Object3D, PerspectiveCamera, Points, PointsMaterial, Scene, Sprite, SpriteMaterial,
  Vector2, WebGLRenderer
} from 'three'

/**
 * A quiet weather layer: rain, snow, drifting fog and a skyline you notice only when you stop reading.
 * Kept under 30 frames a second, at a low pixel ratio, and asleep when the tab is hidden.
 */
const MOODS = {
  rain: { rain: 1, snow: 0, fog: 0.5 },
  snow: { rain: 0, snow: 1, fog: 0.4 },
  fog: { rain: 0.12, snow: 0, fog: 1 },
  smoke: { rain: 0, snow: 0, fog: 0.8 }
}
const TONES = {
  dark: { rain: 0x9fc3cf, snow: 0xe6f0f0, fog: 0x7fa3ae, city: 0x173240, rainAlpha: 0.17, snowAlpha: 0.5, fogAlpha: 0.055, cityAlpha: 0.5 },
  light: { rain: 0x3c5c68, snow: 0xffffff, fog: 0xffffff, city: 0xbccaca, rainAlpha: 0.13, snowAlpha: 0.85, fogAlpha: 0.2, cityAlpha: 0.45 }
}
const FRAME = 1000 / 30
const rnd = (a, b) => a + Math.random() * (b - a)

function puff () {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.45, 'rgba(255,255,255,.35)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return new CanvasTexture(c)
}

export class Atmosphere {
  constructor (canvas, { dark, mood, still, skyline }) {
    this.still = still
    this.renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    this.scene = new Scene()
    this.camera = new PerspectiveCamera(50, 1, 0.1, 100)
    this.camera.position.z = 12
    this.level = { ...MOODS[mood] }
    this.goal = MOODS[mood]
    this.pointer = new Vector2()
    this.last = 0
    this.texture = puff()
    this.buildRain()
    this.buildSnow()
    this.buildFog()
    this.buildCity()
    this.city.visible = skyline
    this.setDark(dark)

    this.onResize = () => { this.resize(); if (this.still) this.render(0) }
    this.onPointer = (e) => this.pointer.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
    this.onVisible = () => (document.hidden ? this.stop() : this.start())
    window.addEventListener('resize', this.onResize)
    window.addEventListener('pointermove', this.onPointer, { passive: true })
    document.addEventListener('visibilitychange', this.onVisible)
    this.resize()
    this.start()
  }

  buildRain () {
    const n = (this.drops = 260)
    this.rainPos = new Float32Array(n * 6)
    this.rainSpeed = Float32Array.from({ length: n }, () => rnd(9, 16))
    for (let i = 0; i < n; i++) this.placeDrop(i, rnd(-9, 9))
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(this.rainPos, 3))
    this.rainMat = new LineBasicMaterial({ transparent: true, depthWrite: false })
    this.rain = new LineSegments(geo, this.rainMat)
    this.rain.frustumCulled = false
    this.scene.add(this.rain)
  }

  placeDrop (i, y) {
    const p = this.rainPos
    const x = rnd(-14, 14)
    const z = rnd(-10, 6)
    const len = rnd(0.35, 0.8)
    p.set([x, y, z, x + len * 0.14, y + len, z], i * 6)
  }

  buildSnow () {
    const n = (this.flakes = 260)
    this.snowPos = new Float32Array(n * 3)
    this.snowSeed = Float32Array.from({ length: n }, () => Math.random() * 6.28)
    for (let i = 0; i < n; i++) this.snowPos.set([rnd(-13, 13), rnd(-8, 8), rnd(-10, 7)], i * 3)
    const geo = new BufferGeometry()
    geo.setAttribute('position', new BufferAttribute(this.snowPos, 3))
    this.snowMat = new PointsMaterial({ size: 0.13, map: this.texture, transparent: true, depthWrite: false })
    this.snow = new Points(geo, this.snowMat)
    this.snow.frustumCulled = false
    this.scene.add(this.snow)
  }

  buildFog () {
    this.fog = Array.from({ length: 7 }, (_, i) => {
      const mat = new SpriteMaterial({ map: this.texture, transparent: true, depthWrite: false })
      const s = new Sprite(mat)
      s.scale.set(rnd(12, 20), rnd(5, 9), 1)
      s.position.set(rnd(-12, 12), rnd(-6, 3), -5 + i * 0.6)
      s.userData.speed = rnd(0.12, 0.35) * (i % 2 ? 1 : -1)
      this.scene.add(s)
      return s
    })
  }

  buildCity () {
    const n = 70
    this.cityMat = new MeshBasicMaterial({ transparent: true, depthWrite: false })
    this.city = new InstancedMesh(new BoxGeometry(1, 1, 1), this.cityMat, n)
    const o = new Object3D()
    for (let i = 0; i < n; i++) {
      const h = rnd(1.5, 5) + (Math.random() < 0.1 ? 3 : 0)
      o.scale.set(rnd(0.7, 1.7), h, 1)
      o.position.set(-24 + (i / n) * 48 + rnd(-0.4, 0.4), -11.5 + h / 2, rnd(-16, -10))
      o.updateMatrix()
      this.city.setMatrixAt(i, o.matrix)
    }
    this.scene.add(this.city)
  }

  setDark (dark) {
    const t = (this.tone = TONES[dark ? 'dark' : 'light'])
    this.rainMat.color = new Color(t.rain)
    this.snowMat.color = new Color(t.snow)
    this.cityMat.color = new Color(t.city)
    for (const s of this.fog) {
      s.material.color = new Color(t.fog)
      s.material.blending = dark ? AdditiveBlending : NormalBlending
      s.material.needsUpdate = true
    }
    if (this.still) this.render(0)
  }

  setMood (mood) {
    this.goal = MOODS[mood] || MOODS.rain
    if (this.still) { this.level = { ...this.goal }; this.render(0) }
  }

  setSkyline (on) {
    this.city.visible = on
    if (this.still) this.render(0)
  }

  resize () {
    const w = window.innerWidth
    const h = window.innerHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  start () {
    if (this.still) return this.render(0)
    if (this.raf) return
    const loop = (now) => {
      this.raf = requestAnimationFrame(loop)
      const dt = now - this.last
      if (dt < FRAME) return
      if (this.last) this.watchSpeed(dt)
      this.last = now
      this.render(Math.min(dt, 80) / 1000)
    }
    this.raf = requestAnimationFrame(loop)
  }

  /** Slow machine: first draw fewer pixels, then stand still. The text always comes first. */
  watchSpeed (dt) {
    this.slow = dt > 70 ? (this.slow || 0) + 1 : Math.max(0, (this.slow || 0) - 1)
    if (this.slow < 25) return
    this.slow = 0
    if (this.renderer.getPixelRatio() > 0.75) {
      this.renderer.setPixelRatio(0.75)
      this.resize()
    } else {
      this.stop()
      this.still = true
    }
  }

  stop () {
    cancelAnimationFrame(this.raf)
    this.raf = 0
    this.last = 0
  }

  render (dt) {
    const { level, goal, tone } = this
    for (const k in level) level[k] += (goal[k] - level[k]) * Math.min(1, dt * 1.2)

    this.rainMat.opacity = tone.rainAlpha * level.rain
    this.rain.visible = level.rain > 0.02
    if (this.rain.visible && dt) {
      const p = this.rainPos
      for (let i = 0; i < this.drops; i++) {
        const k = i * 6
        const d = this.rainSpeed[i] * dt
        p[k + 1] -= d; p[k + 4] -= d
        p[k] -= d * 0.14; p[k + 3] -= d * 0.14
        if (p[k + 4] < -9) this.placeDrop(i, 9)
      }
      this.rain.geometry.attributes.position.needsUpdate = true
    }

    this.snowMat.opacity = tone.snowAlpha * level.snow
    this.snow.visible = level.snow > 0.02
    if (this.snow.visible && dt) {
      const p = this.snowPos
      for (let i = 0; i < this.flakes; i++) {
        const k = i * 3
        this.snowSeed[i] += dt
        p[k] += Math.sin(this.snowSeed[i]) * dt * 0.35
        p[k + 1] -= dt * (0.6 + (i % 5) * 0.12)
        if (p[k + 1] < -8) p[k + 1] = 8
      }
      this.snow.geometry.attributes.position.needsUpdate = true
    }

    for (const s of this.fog) {
      s.material.opacity = tone.fogAlpha * level.fog
      s.position.x += s.userData.speed * dt
      if (Math.abs(s.position.x) > 16) s.position.x = -Math.sign(s.position.x) * 16
    }
    this.cityMat.opacity = tone.cityAlpha

    // The only camera move: a few centimetres of parallax that follow the pointer.
    this.camera.position.x += (this.pointer.x * 0.7 - this.camera.position.x) * Math.min(1, dt * 1.5)
    this.camera.position.y += (-this.pointer.y * 0.35 - this.camera.position.y) * Math.min(1, dt * 1.5)
    this.renderer.render(this.scene, this.camera)
  }

  dispose () {
    this.stop()
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('pointermove', this.onPointer)
    document.removeEventListener('visibilitychange', this.onVisible)
    this.scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
    this.texture.dispose()
    this.renderer.dispose()
  }
}
