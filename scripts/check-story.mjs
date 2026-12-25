/** Validates the story graph and both translations, then plays thousands of random games. */
import { scenes, ENDINGS, OPENS_CASE_2, STARTS } from '../src/story/scenes.js'
import { CLUES, DEDUCTIONS } from '../src/story/data.js'
import { newState, available, choose, rollDice, test, parseBlock, deduce, proof, raise, carryOver } from '../src/story/engine.js'

const langs = {}
for (const lang of ['bg', 'en']) {
  langs[lang] = Object.assign({}, ...(await Promise.all(['act1', 'act2', 'act3', 'act4', 'journalist', 'case2'].map(async (n) => (await import(`../src/i18n/${lang}/story/${n}.js`)).default))))
}
const errors = []
const reach = new Set(Object.values(STARTS))
const probe = newState()
probe.hub = { id: 'hub1', done: [] }

for (const [id, scene] of Object.entries(scenes)) {
  const targets = scene.choices.flatMap((c) => c.route ? c.route.map((r) => r[1]) : [c.to, c.ok, c.fail]).filter(Boolean)
  if (scene.hub) targets.push(...(typeof scene.hub.next === 'object' ? Object.values(scene.hub.next) : [scene.hub.next]))
  for (const t of targets) { if (t !== 'hub' && !scenes[t]) errors.push(`${id}: unknown target ${t}`); reach.add(t) }
  if (!scene.ending && !scene.choices.length) errors.push(`${id}: dead end`)
  for (const cl of [...(scene.fx?.clue || [])]) if (!(cl in CLUES)) errors.push(`${id}: unknown clue ${cl}`)
  for (const c of scene.choices) try { test(probe, c.if) } catch (e) { errors.push(`${id}: ${e.message}`) }
  const [bg, en] = [langs.bg[id], langs.en[id]]
  if (!bg || !en) { errors.push(`${id}: missing text (${!bg ? 'bg' : ''}${!en ? ' en' : ''})`); continue }
  if (!scene.choices[0]?.route && scene.choices.length !== bg.c.length) errors.push(`${id}: ${scene.choices.length} choices, ${bg.c.length} texts`)
  if (bg.c.length !== en.c.length) errors.push(`${id}: choice count differs`)
  if (bg.b.length !== en.b.length) errors.push(`${id}: block count differs ${bg.b.length}/${en.b.length}`)
  bg.b.forEach((raw, i) => {
    const a = parseBlock(raw); const b = parseBlock(en.b[i] || '')
    if (a.cond !== b.cond || a.who !== b.who) errors.push(`${id}: block ${i} differs: ${a.cond}/${a.who} vs ${b.cond}/${b.who}`)
    try { test(probe, a.cond) } catch (e) { errors.push(`${id}: ${e.message}`) }
  })
  for (const t of [bg, en]) for (const s of [t.t, ...t.b, ...t.c.flat()]) {
    if (/[@|]/.test(parseBlock(s).text)) errors.push(`${id}: reserved character in "${s.slice(0, 40)}"`)
    if (/\{(?!first\}|last\})/.test(s)) errors.push(`${id}: unknown placeholder`)
  }
}
for (const id of Object.keys(scenes)) if (!reach.has(id) && id !== 'end_river') errors.push(`${id}: unreachable`)
for (const lang of ['bg', 'en']) for (const id of Object.keys(langs[lang])) if (!scenes[id]) errors.push(`${lang}: orphan text ${id}`)

const flags = new Set(Object.values(scenes).flatMap((s) => s.fx?.flag || []))
const used = JSON.stringify(Object.values(scenes).map((s) => s.choices)) + JSON.stringify(langs.bg)
for (const f of flags) if (!used.includes(`f.${f}`)) errors.push(`flag ${f} is set but never remembered`)
for (const [, id] of used.matchAll(/[#!& ]s\.(\w+)/g)) if (!scenes[id]) errors.push(`condition s.${id}: no such scene`)

const { PLACES } = await import('../src/audio/places.js')
const map = JSON.parse((await import('node:fs')).readFileSync(new URL('../src/data/newyork.json', import.meta.url)))
const ui = { bg: (await import('../src/i18n/bg/ui.js')).default, en: (await import('../src/i18n/en/ui.js')).default }
for (const s of Object.values(scenes)) {
  for (const loc of [...(typeof s.loc === 'object' ? Object.values(s.loc) : [s.loc]), ...s.choices.map((c) => c.lead)].filter(Boolean)) {
    if (!map.points[loc] || !PLACES[loc] || !ui.bg.place[loc] || !ui.en.place[loc]) errors.push(`place ${loc} lacks a point, a sound or a name`)
  }
}

const GAMES = +(process.argv[2] || 6000)
const seen = new Set()
const keep = ['revolver', 'camera', 'flask', 'dollar']
const report = {}

function play (s) {
  let n = 0
  while (!s.ended) {
    if (++n > 90) { errors.push('endless game'); break }
    seen.add(s.scene)
    const opts = available(s)
    for (const o of opts) {
      if (o.index < 0 || o.route) continue
      const raw = langs.bg[s.scene].c[o.index]
      if (Array.isArray(raw) && !raw.some((v) => test(s, parseBlock(v).cond))) errors.push(`${s.scene}: choice ${o.index} can come up without a text`)
    }
    if (!opts.length) { errors.push(`stuck in ${s.scene}`); break }
    let pick = opts[Math.floor(Math.random() * opts.length)]
    if (['end_florida', 'kend_silence'].includes(pick.to) && opts.length > 1 && Math.random() < 0.7) pick = opts.find((o) => o !== pick)
    choose(s, pick, pick.check ? rollDice(s, pick) : null)
    for (const [a, b] of Object.values(DEDUCTIONS)) if (s.clues.includes(a) && s.clues.includes(b)) deduce(s, a, b)
    while (s.points && raise(s, ['nose', 'nerve', 'charm', 'street', 'fists'][Math.floor(Math.random() * 5)]));
  }
  seen.add(s.scene)
  return n
}
function note (key, s, n) {
  const r = (report[key] ??= { games: 0, scenes: 0, proof: 0, ends: {} })
  r.games++; r.scenes += n; r.proof += proof(s); r.ends[s.ended] = (r.ends[s.ended] || 0) + 1
}
for (let g = 0; g < GAMES; g++) {
  const trade = g % 2 ? 'pi' : 'rep'
  const s = newState({ trade, first: 'A', last: 'B', keepsake: keep[Math.floor(g / 2) % 4] })
  for (const k of ['nose', 'nerve', 'street']) s.skills[k]++
  note(`case 1, ${trade}`, s, play(s))
  if (!OPENS_CASE_2.includes(s.ended)) continue
  const s2 = newState({ ...carryOver(s), caseNo: 2 })
  note('case 2', s2, play(s2))
}
for (const e of [...ENDINGS[1], ...ENDINGS[2]]) if (!Object.values(report).some((r) => r.ends[e])) errors.push(`ending ${e} never reached`)
for (const id of Object.keys(scenes)) if (!seen.has(id)) errors.push(`${id}: never visited in ${GAMES} games`)
const words = (l) => Object.values(langs[l]).flatMap((s) => [s.t, ...s.b, ...s.c.flat()]).join(' ').split(/\s+/).length
console.log(`${Object.keys(scenes).length} scenes, words: bg ${words('bg')}, en ${words('en')}`)
for (const [key, r] of Object.entries(report)) {
  console.log(`\n${key}: ${r.games} random games, average ${(r.scenes / r.games).toFixed(1)} scenes, case strength ${(r.proof / r.games).toFixed(1)}`)
  console.log(Object.entries(r.ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${k} ${(v / r.games * 100).toFixed(1)}%`).join('\n'))
}
if (errors.length) { console.error('\n' + [...new Set(errors)].join('\n')); process.exit(1) }
console.log('\nStory is sound.')
