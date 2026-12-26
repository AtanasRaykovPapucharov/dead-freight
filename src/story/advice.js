/**
 * What the case still lacks, in the hero's own hand. Shown in the notebook, at most four at a time.
 * [id, case, condition]; the words live in ui.js under `advice`. A line appears only when he could know it and still do something about it.
 */
import { test } from './engine.js'

export const ADVICE = [
  ['key', 1, 'act<=2 & i.locker_key'],
  ['ruby', 1, 'act<=2 & s.hub2 & f.ruby & !i.locker_key & !c.ledger & !c.page & !s.r2_harlem'],
  ['gus', 1, 'act<=2 & s.hub2 & f.gus & !s.g2_coney'],
  ['hattie', 1, 'act<=2 & s.hub2 & !f.hattie & !s.k2_courier & !h.courier'],
  ['ally', 1, 'act<=2 & s.hub2 & !f.ally & !s.b2_police & !h.police'],
  ['voice', 1, 'act<=2 & s.hub2 & !f.lena_ready & !s.u2_un & !h.un'],
  ['walt', 1, 'act<=2 & rep & f.walt & !f.air & !s.j2_bar'],
  ['secret', 1, 'act<=2 & s.hub2 & f.partner & !s.d2_report'],
  ['quarrel', 1, 'act>=4 & f.partner & t.partner<0 & !s.d3_quarrel'],
  ['pair', 1, 'act>=4 & f.forgiven & t.partner>=2 & !f.sent_hub3 & !s.f_pair'],
  ['thin', 1, 'act>=4 & proof<8'],
  ['ready', 1, 'act>=4 & proof>=8'],
  ['real', 2, 'act<=1 & !c.specimen & !h.harlem'],
  ['tool', 2, 'act<=1 & !c.ink & !h.pens'],
  ['who', 2, 'act>=2 & act<=2 & !c.ink & !c.horn & !c.visitors & !f.mina & !f.ellis'],
  ['island', 2, 'act>=2 & act<=2 & !f.fein & c.ink | act>=2 & act<=2 & !f.fein & c.horn | act>=2 & act<=2 & !f.fein & c.visitors | act>=2 & act<=2 & !f.fein & f.mina | act>=2 & act<=2 & !f.fein & f.ellis'],
  ['deal', 2, 'act>=2 & act<=2 & f.fein & !f.fein_deal'],
  ['escort', 2, 'act>=2 & act<=2 & !f.escort & !s.k_brannigan & !h.police']
]
export const adviceFor = (s) => ADVICE.filter(([, no, cond]) => no === (s.case || 1) && test(s, cond)).slice(0, 4).map(([id]) => id)
