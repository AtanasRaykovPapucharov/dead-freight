/**
 * The other hero. Whichever trade the player picks, the other man works the case beside him.
 * `send` puts the partner on a lead: he rolls for himself and reports when the chapter closes.
 * `ease` is a condition that makes his job four points easier.
 */
const go = (to, extra = {}) => ({ to, ...extra })
const send = (lead, skill, dc, cond, ease) => ({ to: 'hub', send: { lead, skill, dc, ease }, if: [`!h.${lead}`, cond].filter(Boolean).join(' & ') })
const home = { pi: 'office', rep: 'courier' }
const back = go('hub')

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
    found('hub2', 'un', { clue: ['toast'] }),
    found('hub2', 'police', { clue: ['order'] }),
    found('hub2', 'courier', { clue: ['archive'] })
  ], choices: [go('a3_car', { if: 'pi' }), go('j_publisher', { if: 'rep' })] },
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
