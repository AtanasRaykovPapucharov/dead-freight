/** Validates the story graph and both translations, then plays thousands of random games. */
import { scenes, ENDINGS, OPENS_CASE_2, STARTS } from '../src/story/scenes.js'
import { CLUES, DEDUCTIONS } from '../src/story/data.js'
import { newState, available, choose, rollDice, test, parseBlock, deduce, proof, raise, carryOver, canAssist } from '../src/story/engine.js'

const langs = {}
for (const lang of ['bg', 'en']) {
  langs[lang] = Object.assign({}, ...(await Promise.all(['act1', 'act2', 'act3', 'act4', 'journalist', 'case2', 'partner'].map(async (n) => (await import(`../src/i18n/${lang}/story/${n}.js`)).default))))
}
const errors = []
const reach = new Set(Object.values(STARTS))
const probe = newState()
probe.hub = { id: 'hub1', done: [] }

for (const [id, scene] of Object.entries(scenes)) {
  const targets = scene.choices.flatMap((c) => c.route ? c.route.map((r) => r[1]) : [c.to, c.ok, c.fail].flatMap((t) => (t && typeof t === 'object' ? Object.values(t) : t))).filter(Boolean)
  if (scene.hub) targets.push(...(typeof scene.hub.next === 'object' ? Object.values(scene.hub.next) : [scene.hub.next]))
  for (const t of targets) { if (t !== 'hub' && !scenes[t]) errors.push(`${id}: unknown target ${t}`); reach.add(t) }
  if (!scene.ending && !scene.choices.length) errors.push(`${id}: dead end`)
  for (const cl of [...(scene.fx?.clue || []), ...(scene.grants || []).flatMap(([, fx]) => fx.clue || [])]) if (!(cl in CLUES)) errors.push(`${id}: unknown clue ${cl}`)
  for (const [cond] of scene.grants || []) try { test(probe, cond) } catch (e) { errors.push(`${id}: ${e.message}`) }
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
    if (/\{(?!p?first\}|p?last\})/.test(s)) errors.push(`${id}: unknown placeholder`)
  }
}
for (const id of Object.keys(scenes)) if (!reach.has(id) && id !== 'end_river') errors.push(`${id}: unreachable`)
for (const lang of ['bg', 'en']) for (const id of Object.keys(langs[lang])) if (!scenes[id]) errors.push(`${lang}: orphan text ${id}`)

const flags = new Set(Object.values(scenes).flatMap((s) => [...(s.fx?.flag || []), ...s.choices.flatMap((c) => c.fx?.flag || []), ...(s.grants || []).flatMap(([, fx]) => fx.flag || [])]))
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

// ---- the newspaper
const { ARTICLES, WEATHER, published } = await import('../src/story/paper.js')
const press = { bg: (await import('../src/i18n/bg/paper.js')).default, en: (await import('../src/i18n/en/paper.js')).default }
const condOf = (t) => parseBlock(t).cond
for (const a of ARTICLES) {
  const [bg, en] = [press.bg[a.id], press.en[a.id]]
  if (!bg || !en) { errors.push(`article ${a.id}: missing text`); continue }
  if (!WEATHER[a.date] || !ui.bg.paper.weather[WEATHER[a.date]]) errors.push(`article ${a.id}: no weather for ${a.date}`)
  if (!!bg.d !== !!en.d || bg.b.map(condOf).join() !== en.b.map(condOf).join() || [bg.n].flat().map(condOf).join() !== [en.n].flat().map(condOf).join()) errors.push(`article ${a.id}: languages differ`)
  for (const t of [bg, en]) for (const raw of [t.h, t.d || '', ...t.b, ...[t.n].flat()]) {
    try { test(probe, condOf(raw)) } catch (e) { errors.push(`article ${a.id}: ${e.message}`) }
    if (/[@|]/.test(parseBlock(raw).text) || /\{(?!p?first\}|p?last\})/.test(raw)) errors.push(`article ${a.id}: reserved character`)
  }
  for (const e of a.end || []) if (![...ENDINGS[1], ...ENDINGS[2]].includes(e)) errors.push(`article ${a.id}: unknown ending ${e}`)
  for (const [, id] of (a.if || '').matchAll(/s\.(\w+)/g)) if (!scenes[id]) errors.push(`article ${a.id}: no scene ${id}`)
}
for (const l of ['bg', 'en']) for (const id of Object.keys(press[l])) if (!ARTICLES.some((a) => a.id === id)) errors.push(`${l}: orphan article ${id}`)
// ---- the notebook's hints
const { ADVICE } = await import('../src/story/advice.js')
for (const [id, , cond] of ADVICE) {
  if (!ui.bg.advice[id] || !ui.en.advice[id]) errors.push(`advice ${id}: missing text`)
  try { test(probe, cond) } catch (e) { errors.push(`advice ${id}: ${e.message}`) }
}
const printed = new Set()
function readPaper (s) {
  const list = published(s)
  const leads = {}
  for (const a of list) {
    printed.add(a.id)
    if (a.size === 'lead' && (leads[a.date] = (leads[a.date] || 0) + 1) > 1 && !a.late && !list.some((b) => b.date === a.date && b.late)) errors.push(`two front pages on ${a.date}`)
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
    readPaper(s)
    const opts = available(s)
    for (const o of opts) {
      if (o.index < 0 || o.route) continue
      const raw = langs.bg[s.scene].c[o.index]
      if (Array.isArray(raw) && !raw.some((v) => test(s, parseBlock(v).cond))) errors.push(`${s.scene}: choice ${o.index} can come up without a text`)
    }
    if (!opts.length) { errors.push(`stuck in ${s.scene}`); break }
    let pick = opts[Math.floor(Math.random() * opts.length)]
    if (['end_florida', 'kend_silence'].includes(pick.to) && opts.length > 1 && Math.random() < 0.7) pick = opts.find((o) => o !== pick)
    choose(s, pick, pick.check ? rollDice(s, pick, canAssist(s, pick) && !!s.assist--) : null)
    for (const [a, b] of Object.values(DEDUCTIONS)) if (s.clues.includes(a) && s.clues.includes(b)) deduce(s, a, b)
    while (s.points && raise(s, ['nose', 'nerve', 'charm', 'street', 'fists'][Math.floor(Math.random() * 5)]));
  }
  seen.add(s.scene)
  readPaper(s)
  return n
}
function note (key, s, n) {
  const r = (report[key] ??= { games: 0, scenes: 0, proof: 0, ends: {} })
  r.games++; r.scenes += n; r.proof += proof(s); r.ends[s.ended] = (r.ends[s.ended] || 0) + 1
}
for (let g = 0; g < GAMES; g++) {
  const trade = g % 2 ? 'pi' : 'rep'
  const s = newState({ trade, first: 'A', last: 'B', keepsake: keep[Math.floor(g / 2) % 4], level: ['normal', 'normal', 'story', 'hard'][Math.floor(g / 8) % 4] })
  for (const k of ['nose', 'nerve', 'street']) s.skills[k]++
  note(`case 1, ${trade}`, s, play(s))
  if (!OPENS_CASE_2.includes(s.ended)) continue
  const s2 = newState({ ...carryOver(s), caseNo: 2 })
  note('case 2', s2, play(s2))
}
for (const a of ARTICLES) if (!printed.has(a.id)) errors.push(`article ${a.id} never printed`)
for (const e of [...ENDINGS[1], ...ENDINGS[2]]) if (!Object.values(report).some((r) => r.ends[e])) errors.push(`ending ${e} never reached`)
for (const id of Object.keys(scenes)) if (!seen.has(id)) errors.push(`${id}: never visited in ${GAMES} games`)
const words = (l) => Object.values(langs[l]).flatMap((s) => [s.t, ...s.b, ...s.c.flat()]).join(' ').split(/\s+/).length
console.log(`${ARTICLES.length} newspaper articles`)
console.log(`${Object.keys(scenes).length} scenes, words: bg ${words('bg')}, en ${words('en')}`)
for (const [key, r] of Object.entries(report)) {
  console.log(`\n${key}: ${r.games} random games, average ${(r.scenes / r.games).toFixed(1)} scenes, case strength ${(r.proof / r.games).toFixed(1)}`)
  console.log(Object.entries(r.ends).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${k} ${(v / r.games * 100).toFixed(1)}%`).join('\n'))
}
if (errors.length) { console.error('\n' + [...new Set(errors)].join('\n')); process.exit(1) }
console.log('\nStory is sound.')
