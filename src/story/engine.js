/** Pure game rules: no Vue, no storage. The Pinia store and scripts/check-story.mjs share this file. */
import { scenes, STARTS } from './scenes.js'
import { CLUES, DEDUCTIONS, HP_MAX, LEVELS, PARTNERS, TRADES, XP_STEP, SKILL_MAX, partnerTrade } from './data.js'

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const add = (list, id) => (list.includes(id) ? false : (list.push(id), true))

export function newState ({ trade = 'pi', first = '', last = '', named = true, skills, keepsake = 'revolver', level = 'normal', caseNo = 1, past = null } = {}) {
  const state = {
    case: caseNo, past,
    trade, first, last, named, keepsake, level,
    skills: { ...(skills || TRADES[trade]) },
    hp: HP_MAX, luck: keepsake === 'dollar' ? 5 : 3, money: 40, heat: 0,
    xp: 0, points: 0, flask: keepsake === 'flask' ? 2 : 0,
    clues: [], items: [keepsake], flags: [], deductions: [], met: [],
    trust: { partner: caseNo === 1 || past?.flags.includes('apart') ? 0 : past?.flags.includes('pair') ? 2 : 1, vivian: 0, ruby: 0, brannigan: 0, lena: 0 },
    assist: 0, away: null,
    scene: STARTS[caseNo], time: ['mon', '23:10'], loc: null, route: [], act: 1,
    hub: null, visits: {}, changes: [], echo: null, log: [], ended: null
  }
  enter(state, STARTS[caseNo])
  return state
}

/** Games saved before there was a partner: they keep running, and simply run without him. */
export function upgrade (s) {
  if (!s) return s
  s.trust.partner ??= 0
  s.assist ??= 0
  s.away ??= null
  s.level ??= 'normal'
  if (s.hub) s.hub.sent ??= null
  return s
}

/** The hero as he walks out of the first case, ready to be carried into the second. */
export function carryOver (s) {
  const flags = [...s.flags]
  const been = (...ids) => ids.some((id) => s.visits[id])
  if (been('u2_lena', 'u2_wary', 'f_un')) flags.push('met_lena')
  if (been('f_un_cut')) flags.push('lena_cut')
  if (been('m1_brannigan', 'b2_police', 'a3_cops', 'f_raid')) flags.push('met_brannigan')
  if (s.ended === 'edition') flags.push('printed') // whichever door it went through
  if (['edition', 'assembly', 'witness', 'air', 'pair'].includes(s.ended)) flags.push('fell')
  if (s.trust.partner >= 3) flags.push('pair')
  if (s.trust.partner < 0) flags.push('apart')
  const { trade, first, last, named, keepsake, level, skills } = s
  return { trade, first, last, named, keepsake, level, skills: { ...skills }, past: { ending: s.ended, flags } }
}

export const proof = (s) =>
  s.clues.reduce((sum, id) => sum + (CLUES[id] || 0), 0) + s.deductions.length

/** Condition language: tokens joined with &, alternatives with |. pi, rep, c.clue, d.deduction, i.item, f.flag, s.scene (visited), v.N (leads done), h.lead (taken in this chapter by the hero or his partner), money>=N, t.ruby>=1, w.flag (from the first case) ... */
export function test (s, cond) {
  if (!cond) return true
  if (cond.includes('|')) return cond.split('|').some((part) => test(s, part))
  return cond.split('&').every((raw) => {
    let tok = raw.trim()
    const not = tok.startsWith('!')
    if (not) tok = tok.slice(1)
    const cmp = tok.match(/^([\w.]+)\s*(>=|<=|<|>)\s*(-?\d+)$/)
    let ok
    if (cmp) {
      const [, key, op, num] = cmp
      const val = key === 'proof' ? proof(s) : key.startsWith('t.') ? s.trust[key.slice(2)] : s[key]
      if (typeof val !== 'number') throw new Error(`Unknown value in condition: ${tok}`)
      ok = op === '>=' ? val >= +num : op === '<=' ? val <= +num : op === '<' ? val < +num : val > +num
    } else if (tok === 'pi' || tok === 'rep') ok = s.trade === tok
    else {
      const [kind, id] = tok.split('.')
      if (kind === 'c') ok = s.clues.includes(id)
      else if (kind === 'd') ok = s.deductions.includes(id)
      else if (kind === 'i') ok = s.items.includes(id)
      else if (kind === 'f') ok = s.flags.includes(id)
      else if (kind === 'w') ok = !!s.past?.flags.includes(id)
      else if (kind === 's') ok = !!s.visits[id]
      else if (kind === 'h') ok = !!s.hub && (s.hub.done.includes(id) || s.hub.sent === id)
      else if (kind === 'v') ok = (s.hub?.done.length ?? 0) === +id
      else throw new Error(`Unknown condition: ${tok}`)
    }
    return not ? !ok : ok
  })
}

function gainXp (s, n) {
  s.xp += n
  while (s.xp >= XP_STEP) {
    s.xp -= XP_STEP
    s.points++
    s.changes.push({ type: 'point', n: 1 })
  }
}

function apply (s, fx) {
  if (!fx) return
  const num = (key, lo, hi) => {
    if (!fx[key]) return
    const before = s[key]
    s[key] = clamp(before + fx[key], lo, hi)
    if (s[key] !== before) s.changes.push({ type: key, n: s[key] - before })
  }
  num('money', 0, 99999)
  num('hp', 0, HP_MAX)
  num('luck', 0, 9)
  num('heat', 0, 10)
  if (fx.assist) s.assist = fx.assist
  if (fx.rift && s.trust.partner > -1) { // some sentences no friendship is thick enough for
    s.changes.push({ type: 'trust', id: 'partner', n: -1 - s.trust.partner })
    s.trust.partner = -1
  }
  if (fx.mend && s.trust.partner < 1) { // a quarrel made up
    s.changes.push({ type: 'trust', id: 'partner', n: 1 - s.trust.partner })
    s.trust.partner = 1
  }
  for (const id of fx.clue || []) if (add(s.clues, id)) s.changes.push({ type: 'clue', id })
  for (const id of fx.loseClue || []) {
    s.clues = s.clues.filter((c) => c !== id)
    s.changes.push({ type: 'loseClue', id })
  }
  for (const id of fx.item || []) if (add(s.items, id)) s.changes.push({ type: 'item', id })
  for (const id of fx.lose || []) s.items = s.items.filter((i) => i !== id)
  for (const id of fx.flag || []) add(s.flags, id)
  for (const [who, n] of Object.entries(fx.trust || {})) {
    s.trust[who] += n
    s.changes.push({ type: 'trust', id: who, n })
  }
}

function enter (s, id) {
  const scene = scenes[id]
  if (!scene) throw new Error(`No scene: ${id}`)
  s.scene = id
  const loc = typeof scene.loc === 'object' ? scene.loc[s.trade] : scene.loc
  if (loc && loc !== s.loc) {
    s.loc = loc
    s.route.push(loc)
  }
  if (scene.act && scene.act > s.act) {
    s.act = scene.act
    s.changes.push({ type: 'act', n: scene.act })
    gainXp(s, 2)
    if (s.flags.includes('partner')) s.assist = 1
  }
  if (scene.hub) {
    if (s.hub?.id !== id) {
      s.hub = { id, done: [], sent: null }
      if (scene.at) s.time = scene.at
    } else if (s.hub.done.length) s.time = scene.hub.slots[s.hub.done.length] // back at the desk: the clock has moved on
  } else if (scene.at) s.time = scene.at
  apply(s, scene.fx)
  if (scene.grants) {
    s.away = null
    for (const [cond, fx] of scene.grants) if (test(s, cond)) apply(s, fx)
  }
  s.visits[id] = (s.visits[id] || 0) + 1
  if (scene.ending) s.ended = scene.ending
}

function resolveTarget (s, to) {
  if (typeof to === 'object') return to[s.trade]
  if (to !== 'hub') return to
  const hub = scenes[s.hub.id].hub
  if (s.hub.done.length < hub.slots.length) return s.hub.id
  const pick = (t) => (typeof t === 'object' ? t[s.trade] : t)
  const next = pick(hub.next)
  // `solo` is the way round a scene that needs the partner
  return scenes[next].solo && !s.flags.includes('partner') ? pick(scenes[next].solo) : next
}

/** Choices that exist right now, with their original index (texts are matched by it). */
export function available (s) {
  const scene = scenes[s.scene]
  if (scene.ending) return []
  if (s.hp <= 0) return [{ index: -1, to: 'end_river' }]
  return scene.choices
    .map((c, index) => ({ ...c, index }))
    .filter((c) => test(s, c.if) && !(c.lead && (s.hub?.done.includes(c.lead) || s.hub?.sent === c.lead)))
}

/** What the partner is worth in this trade. */
export const partnerSkill = (s, skill) => PARTNERS[partnerTrade(s)][skill]
/** Once an act the hero can do it the way his partner would. */
export const canAssist = (s, choice) => s.assist > 0 && partnerSkill(s, choice.check.skill) > s.skills[choice.check.skill]

/** The number to beat, after the hero's skill, gun and the heat on him. */
export function odds (s, choice, assist = false) {
  const { skill } = choice.check
  const dc = choice.check.dc + LEVELS[s.level]
  const gun = choice.gun && s.items.includes('revolver') ? 2 : 0
  const heat = ['charm', 'street'].includes(skill) ? (s.heat >= 6 ? 2 : s.heat >= 3 ? 1 : 0) : 0
  const base = assist ? partnerSkill(s, skill) : s.skills[skill]
  const bonus = base + gun - heat
  const need = dc - bonus
  return { skill, dc, base, assist, gun, heat, bonus, need, chance: chanceOf(need) }
}

/** Double six always works, snake eyes never do. */
const passes = (a, b, need) => a + b === 12 || (a + b !== 2 && a + b >= need)
function chanceOf (need) {
  let hits = 0
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (passes(a, b, need)) hits++
  return Math.round((hits / 36) * 100)
}

export function rollDice (s, choice, assist = false, rnd = Math.random) {
  const die = () => 1 + Math.floor(rnd() * 6)
  const o = odds(s, choice, assist)
  const a = die()
  const b = die()
  return { ...o, a, b, total: a + b + o.bonus, ok: passes(a, b, o.need) }
}

/** The partner takes a lead alone. He rolls now, and tells when the chapter closes. */
function send (s, { lead, skill, dc, ease }, rnd) {
  const die = () => 1 + Math.floor(rnd() * 6)
  const { need } = sendOdds(s, { skill, dc, ease })
  const hub = s.hub.id
  s.hub.sent = lead
  s.away = lead
  add(s.flags, `sent_${hub}`)
  add(s.flags, `${passes(die(), die(), need) ? 'ok' : 'no'}_${hub}_${lead}`)
  s.changes.push({ type: 'sent', id: lead })
}

/** How the partner is likely to do on a lead of his own. He tries harder for a man he trusts. */
export function sendOdds (s, { skill, dc, ease }) {
  const trust = s.trust.partner >= 2 ? 1 : s.trust.partner < 0 ? -1 : 0
  const need = dc - partnerSkill(s, skill) - trust - (ease && test(s, ease) ? 4 : 0)
  return { skill, need, chance: chanceOf(need) }
}

/** Take a choice. `result` is the dice outcome when the choice has a check. */
export function choose (s, choice, result = null, rnd = Math.random) {
  s.changes = []
  const from = s.scene
  s.echo = { scene: from, index: choice.index, roll: result && { skill: result.skill, ok: result.ok, total: result.total, dc: result.dc } }
  // `open` remembers which roads could really be taken at that moment
  s.log.push({ scene: from, index: choice.index, time: s.time, ok: result ? result.ok : null, open: available(s).map((c) => c.index) })
  if (choice.lead) {
    const hub = scenes[from].hub
    s.time = hub.slots[Math.min(s.hub.done.length, hub.slots.length - 1)]
    s.hub.done.push(choice.lead)
  }
  apply(s, choice.fx)
  if (choice.send) send(s, choice.send, rnd)
  if (result) gainXp(s, 1)
  let to = choice.to
  if (choice.check) to = result.ok ? choice.ok : choice.fail
  if (choice.route) to = choice.route.find(([cond]) => test(s, cond))[1]
  enter(s, resolveTarget(s, to))
  return s
}

export function deduce (s, a, b) {
  const hit = Object.entries(DEDUCTIONS).find(([, pair]) => pair.includes(a) && pair.includes(b) && a !== b)
  if (!hit || s.deductions.includes(hit[0])) return null
  s.deductions.push(hit[0])
  gainXp(s, 2)
  return hit[0]
}

export function raise (s, skill) {
  if (s.points < 1 || s.skills[skill] >= SKILL_MAX) return false
  s.points--
  s.skills[skill]++
  return true
}

export function drink (s) {
  if (!s.flask || s.hp >= HP_MAX) return false
  s.flask--
  s.hp = Math.min(HP_MAX, s.hp + 4)
  return true
}

/** Story blocks look like "#cond# speaker> text". Both prefixes are optional. */
export function parseBlock (raw) {
  let text = raw
  let cond = ''
  const c = text.match(/^#([^#]+)#\s*/)
  if (c) { cond = c[1]; text = text.slice(c[0].length) }
  const w = text.match(/^([a-z]+)>\s*/)
  if (w) text = text.slice(w[0].length)
  return { cond, who: w ? w[1] : null, text }
}
