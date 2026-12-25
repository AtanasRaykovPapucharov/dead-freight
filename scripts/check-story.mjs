/** Validates the story graph and both translations, then plays thousands of random games. */
import { scenes, ENDINGS, START } from '../src/story/scenes.js'
import { CLUES, DEDUCTIONS } from '../src/story/data.js'
import { newState, available, choose, rollDice, test, parseBlock, deduce, proof, raise } from '../src/story/engine.js'

const langs = {}
for (const lang of ['bg', 'en']) {
  langs[lang] = Object.assign({}, ...(await Promise.all([1, 2, 3, 4].map(async (n) => (await import(`../src/i18n/${lang}/story/act${n}.js`)).default))))
}
const errors = []
const reach = new Set([START])
const probe = newState()
probe.hub = { id: 'hub1', done: [] }

for (const [id, scene] of Object.entries(scenes)) {
  const targets = scene.choices.flatMap((c) => c.route ? c.route.map((r) => r[1]) : [c.to, c.ok, c.fail]).filter(Boolean)
  if (scene.hub) targets.push(scene.hub.next)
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
    if (/[@|]/.test(s)) errors.push(`${id}: reserved character in "${s.slice(0, 40)}"`)
    if (/\{(?!first\}|last\})/.test(s)) errors.push(`${id}: unknown placeholder`)
  }
}
for (const id of Object.keys(scenes)) if (!reach.has(id) && id !== 'end_river') errors.push(`${id}: unreachable`)
for (const lang of ['bg', 'en']) for (const id of Object.keys(langs[lang])) if (!scenes[id]) errors.push(`${lang}: orphan text ${id}`)

const flags = new Set(Object.values(scenes).flatMap((s) => s.fx?.flag || []))
const used = JSON.stringify(Object.values(scenes).map((s) => s.choices)) + JSON.stringify(langs.bg)
for (const f of flags) if (!used.includes(`f.${f}`)) errors.push(`flag ${f} is set but never remembered`)
for (const [, id] of used.matchAll(/[#!& ]s\.(\w+)/g)) if (!scenes[id]) errors.push(`condition s.${id}: no such scene`)

const GAMES = +(process.argv[2] || 6000)
const tally = Object.fromEntries(ENDINGS.map((e) => [e, 0]))
const seen = new Set()
let steps = 0
const proofs = []
for (let g = 0; g < GAMES; g++) {
  const s = newState({ trade: g % 2 ? 'pi' : 'rep', first: 'A', last: 'B', keepsake: ['revolver', 'camera', 'flask', 'dollar'][g % 4] })
  for (const k of ['nose', 'nerve', 'street']) s.skills[k]++
  let n = 0
  while (!s.ended) {
    if (++n > 80) { errors.push('endless game'); break }
    seen.add(s.scene)
    const opts = available(s)
    if (!opts.length) { errors.push(`stuck in ${s.scene}`); break }
    let pick = opts[Math.floor(Math.random() * opts.length)]
    if (pick.to === 'end_florida' && opts.length > 1 && Math.random() < 0.7) pick = opts[1]
    choose(s, pick, pick.check ? rollDice(s, pick) : null)
    if (g % 3) for (const [, [a, b]] of Object.entries(DEDUCTIONS)) if (s.clues.includes(a) && s.clues.includes(b)) deduce(s, a, b)
    while (s.points && raise(s, ['nose', 'nerve', 'charm', 'street', 'fists'][Math.floor(Math.random() * 5)]));
  }
  steps += n; seen.add(s.scene); tally[s.ended]++; proofs.push(proof(s))
}
for (const id of Object.keys(scenes)) if (!seen.has(id)) errors.push(`${id}: never visited in ${GAMES} games`)
const words = (l) => Object.values(langs[l]).flatMap((s) => [s.t, ...s.b, ...s.c.flat()]).join(' ').split(/\s+/).length
console.log(`${Object.keys(scenes).length} scenes, words: bg ${words('bg')}, en ${words('en')}`)
console.log(`${GAMES} random games, average ${(steps / GAMES).toFixed(1)} scenes, average case strength ${(proofs.reduce((a, b) => a + b, 0) / GAMES).toFixed(1)}`)
console.table(Object.fromEntries(Object.entries(tally).map(([k, v]) => [k, `${(v / GAMES * 100).toFixed(1)}%`])))
if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1) }
console.log('Story is sound.')
