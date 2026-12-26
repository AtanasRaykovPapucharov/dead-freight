/** Cuts the story graph into small trees, one per lead or chapter, and lays each of them out for drawing. */
import { scenes } from './scenes.js'

const CHAPTERS = {
  1: [
    ['1', { root: 'a1_start' }, { hub: 'hub1' }, { root: 'd1_report' }, { root: 'a1_home' }],
    ['2', { hub: 'hub2' }, { root: 'd2_report' }],
    ['3', { root: 'j_publisher', trade: 'rep' }, { root: 'a3_car' }],
    ['4', { hub: 'hub3' }, { root: 'a4_dawn' }]
  ],
  2: [['1', { root: 'k_start' }, { hub: 'khub1' }, { root: 'kd1_report' }], ['2', { root: 'k_own' }, { hub: 'khub2' }, { root: 'kd2_report' }], ['3', { root: 'k_call' }], ['4', { root: 'k_court' }]]
}
const TRADE = { pi: 'rep', rep: 'pi' }
/** A choice that belongs to the other trade only. */
const foreign = (c, trade) => c.if?.split(/\W/)[0] === TRADE[trade]
const next = (id, trade) => scenes[id].choices.filter((c) => !foreign(c, trade)).flatMap((c) => (c.route ? c.route.map((r) => r[1]) : [typeof c.to === 'object' ? c.to[trade] : c.to, c.ok, c.fail])).filter((t) => t && t !== 'hub')
const REPORTER_ONLY = ['end_air']

function tree (root, stops, trade) {
  const depth = { [root]: 0 }
  const links = []
  const visit = (id, trail) => {
    for (const t of new Set(next(id, trade))) {
      if (stops.has(t) || trail.includes(t) || (trade !== 'rep' && REPORTER_ONLY.includes(t))) continue
      if (!links.some(([a, b]) => a === id && b === t)) links.push([id, t])
      if ((depth[t] ?? -1) < depth[id] + 1) {
        depth[t] = depth[id] + 1
        visit(t, [...trail, id])
      }
    }
  }
  visit(root, [])
  const rows = []
  for (const [id, d] of Object.entries(depth)) (rows[d] ??= []).push(id)
  const at = {}
  rows.forEach((row, d) => {
    // Keep children under their parents, so lines cross as little as possible.
    const centre = (id) => {
      const up = links.filter(([a, b]) => b === id && at[a]).map(([a]) => at[a].x)
      return up.length ? up.reduce((a, b) => a + b, 0) / up.length : 0
    }
    row.map((id) => [id, centre(id)]).sort((a, b) => a[1] - b[1]).forEach(([id], i) => { at[id] = { x: (i - (row.length - 1) / 2) * 40, y: d * 46 } })
  })
  const half = Math.max(...rows.map((r) => r.length)) * 20
  return { root, links, nodes: Object.entries(at).map(([id, p]) => ({ id, ...p })), at, width: half * 2 + 8, height: (rows.length - 1) * 46 + 32 }
}

export function chapters (caseNo, trade) {
  const parts = CHAPTERS[caseNo].map(([act, ...list]) => [act, list.filter((p) => !p.trade || p.trade === trade)])
  const allowed = (c) => !foreign(c, trade)
  const roots = parts.flatMap(([, list]) => list.flatMap((p) => (p.root ? [{ id: p.root }] : scenes[p.hub].choices.filter(allowed).map((c) => ({ id: c.to, lead: c.lead })))))
  const stops = new Set([...roots.map((r) => r.id), 'hub1', 'hub2', 'hub3', 'khub1', 'khub2'])
  return parts.map(([act, list]) => ({
    act,
    trees: list.flatMap((p) => (p.root ? [{ id: p.root }] : scenes[p.hub].choices.filter(allowed).map((c) => ({ id: c.to, lead: c.lead }))))
      .map((r) => ({ ...tree(r.id, stops, trade), lead: r.lead }))
  }))
}
