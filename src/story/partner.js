/**
 * The other hero. Whichever trade the player picks, the other man works the case beside him.
 * `send` puts the partner on a lead: he rolls for himself and reports when the chapter closes.
 * `ease` is a condition that makes his job four points easier.
 */
const go = (to, extra = {}) => ({ to, ...extra })
const send = (lead, skill, dc, cond, ease) => ({ to: 'hub', send: { lead, skill, dc, ease }, if: [`!h.${lead}`, cond].filter(Boolean).join(' & ') })
const home = { pi: 'office', rep: 'courier' }
const roll = (skill, dc, ok, fail, extra = {}) => ({ check: { skill, dc }, ok, fail, ...extra })
const back = go('hub')
const onward = { pi: 'a3_car', rep: 'j_publisher' }

/** Effects of what the partner found, applied when he reports. */
const found = (hub, lead, fx) => [`f.ok_${hub}_${lead}`, { trust: { partner: 1 }, ...fx }]

export default {
  // ---- the first case
  d1_meet: { loc: home, mood: 'rain', at: ['mon', '23:35'], fx: { flag: ['partner'], assist: 1 }, choices: [
    go('hub1', { fx: { trust: { partner: 2 } } }),
    go('hub1', { fx: { trust: { partner: 1 } } }),
    go('hub1')
  ] },
  d1_send: { loc: home, mood: 'rain', choices: [send('morgue', 'nose', 9), send('pier', 'street', 9), send('club', 'charm', 9), back] },
  d1_report: { loc: 'diner', mood: 'rain', solo: 'a1_home', at: ['tue', '02:40'], grants: [
    found('hub1', 'morgue', { clue: ['lungs'] }),
    found('hub1', 'pier', { clue: ['waterline'], flag: ['gus'] }),
    found('hub1', 'club', { clue: ['sister'], flag: ['ruby'] })
  ], choices: [go('a1_home', { fx: { trust: { partner: 1 } } }), go('a1_home', { fx: { luck: 1 } })] },
  d1_envelope: { loc: home, mood: 'fog', at: ['tue', '08:10'], choices: [
    go('hub2', { fx: { trust: { partner: 1 } } }),
    go('hub2', { fx: { trust: { partner: -2 } } }),
    go('hub2', { fx: { money: -5000, flag: ['returned'], trust: { partner: 2 }, luck: 1 } })
  ] },
  d2_send: { loc: home, mood: 'fog', choices: [
    send('wallst', 'charm', 10), send('un', 'charm', 9), send('police', 'nerve', 9), send('courier', 'nose', 9, 'pi'), back
  ] },
  d2_report: { loc: 'diner', mood: 'rain', solo: { pi: 'a3_car', rep: 'j_publisher' }, at: ['wed', '20:00'], grants: [
    found('hub2', 'wallst', { clue: ['payments'] }),
    found('hub2', 'un', { clue: ['toast'], flag: ['lena_ready'] }),
    found('hub2', 'police', { clue: ['order'] }),
    found('hub2', 'courier', { clue: ['archive'] }),
    // he has heard what you did, and he has an opinion
    ['f.gus_safe', { trust: { partner: 1 } }],
    ['s.g2_witness & !f.gus_safe', { trust: { partner: -1 } }],
    ['f.ruby_safe', { trust: { partner: 1 } }],
    ['f.kissed', { trust: { partner: -1 } }]
  ], choices: [go('a3_car', { if: 'pi' }), go('j_publisher', { if: 'rep' }), go('d2_ask')] },

  // ---- what he signed, long before you
  d2_ask: { loc: 'diner', mood: 'rain', at: ['wed', '20:40'], choices: [
    go('d2_truth', { if: 'pi & c.archive | rep & c.order' }),
    go('d2_truth', { if: 't.partner>=4' }),
    roll('nerve', 8, 'd2_truth', 'd2_silent'),
    go(onward)
  ] },
  d2_truth: { loc: 'diner', mood: 'rain', choices: [
    go(onward, { fx: { flag: ['forgiven'], trust: { partner: 2 } } }),
    go(onward, { fx: { trust: { partner: 1 } } }),
    go(onward, { fx: { flag: ['broken'], trust: { partner: -5 } } })
  ] },
  d2_silent: { loc: 'diner', mood: 'rain', choices: [go(onward)] },
  d3_quarrel: { loc: 'diner', mood: 'snow', choices: [
    roll('charm', 8, 'd3_mended', 'd3_gone'),
    go('d3_mended', { if: 'f.bought & !f.returned & money>=5000', fx: { money: -5000, flag: ['returned'] } }),
    back
  ] },
  d3_mended: { loc: 'diner', mood: 'snow', fx: { mend: true, flag: ['forgiven'] }, choices: [back] },
  d3_gone: { loc: 'diner', mood: 'snow', choices: [back] },
  f_pair: { loc: 'court', mood: 'smoke', at: ['thu', '21:40'], choices: [
    go('f_pair_ok', { if: 'c.ledger | c.books | c.payments' }),
    roll('nerve', 8, 'f_pair_ok', 'f_pair_no')
  ] },
  f_pair_ok: { loc: 'court', mood: 'smoke', fx: { clue: ['oath'], trust: { partner: 1 } }, choices: [{ route: [['proof>=6', 'end_pair'], ['', 'end_small']] }] },
  f_pair_no: { loc: 'court', mood: 'smoke', fx: { trust: { partner: 1 } }, choices: [go('a4_dawn')] },
  a4_oath: { loc: 'court', mood: 'snow', at: ['fri', '09:00'], fx: { clue: ['oath'] }, choices: [go('end_pair')] },
  end_pair: { loc: 'diner', mood: 'snow', at: ['fri', '19:00'], ending: 'pair', choices: [] },

  d3_rescue: { loc: 'warehouse', mood: 'smoke', fx: { flag: ['rescued'], trust: { partner: 1 } }, choices: [go('a3_senator')] },
  d3_bridge: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved', 'pair_bridge'], trust: { ruby: 1, partner: 1 } }, choices: [go('hub3')] },
  d3_plan: { loc: home, mood: 'snow', choices: [
    send('pier', 'street', 10, '', 'f.ally | f.dutch_turned'), send('idlewild', 'nose', 9), send('courier', 'nerve', 10, '', 'f.hattie'), back
  ] },

  // ---- the second case
  kd1_send: { loc: home, mood: 'rain', choices: [
    send('grave', 'nose', 9), send('pens', 'charm', 9), send('harlem', 'charm', 8), back
  ] },
  kd1_report: { loc: 'diner', mood: 'rain', solo: 'k_own', at: ['sat', '20:00'], grants: [
    found('khub1', 'grave', { clue: ['cardboard'] }),
    found('khub1', 'pens', { clue: ['ink'] }),
    found('khub1', 'harlem', { clue: ['specimen'] })
  ], choices: [go('k_own')] },
  kd2_send: { loc: home, mood: 'fog', choices: [send('police', 'nerve', 9), send('courier', 'nose', 9), send('pens', 'charm', 9, '!c.ink & !s.k_pens'), back] },
  kd2_report: { loc: 'diner', mood: 'fog', solo: 'k_call', at: ['sun', '19:40'], grants: [
    found('khub2', 'police', { clue: ['visitors'], flag: ['escort'] }),
    found('khub2', 'courier', { clue: ['enlarged'] }),
    found('khub2', 'pens', { clue: ['ink'] })
  ], choices: [go('k_call')] },
  k_clock_pair: { loc: 'grand', mood: 'smoke', fx: { flag: ['mina_safe'], trust: { partner: 1 } }, choices: [go('k_court')] }
}
