/**
 * The skeleton of the story. All prose lives in src/i18n/<lang>/story/*.js under the same scene id;
 * choices are matched by index.
 *
 * Scene
 *   loc     key from data/newyork.json, or { pi, rep } when it depends on the hero's trade
 *   mood    rain | fog | snow | smoke (drives the three.js atmosphere)
 *   at      [day, 'HH:MM'] sets the story clock
 *   fx      effects applied on arrival
 *   hub     { slots, next }: an open chapter; each slot is one lead the hero has time for
 *   grants  [[condition, effects]]: what the partner brings back when he reports
 *   solo    next scene for old saves that have no partner
 *   ending  id of the ending
 *
 * Choice
 *   to      next scene ('hub' returns to the open chapter), or { pi, rep }
 *   if      condition, see engine.js > test()
 *   check   [skill, difficulty, options]; then `ok` and `fail` replace `to`
 *   send    { lead, skill, dc, ease }: the partner takes a lead alone, see partner.js
 *   lead    true for hub destinations, also drawn as pins on the map
 */
import journalist from './journalist.js'
import case2, { ENDINGS2, START2 } from './case2.js'
import partner from './partner.js'

const home = { pi: 'office', rep: 'courier' }
const go = (to, extra = {}) => ({ to, ...extra })
const roll = (skill, dc, ok, fail, extra = {}) => ({ check: { skill, dc }, ok, fail, ...extra })
const back = [go('hub')]

export const STARTS = { 1: 'a1_start', 2: START2 }

export const scenes = {
  /* ---------- Act one. Monday night ---------- */
  a1_start: { act: 1, loc: home, mood: 'rain', at: ['mon', '23:10'], choices: [
    go('a1_vivian'),
    roll('nose', 8, 'a1_read', 'a1_slip')
  ] },
  a1_read: { loc: home, mood: 'rain', fx: { clue: ['band'] }, choices: [go('a1_vivian')] },
  a1_slip: { loc: home, mood: 'rain', fx: { trust: { vivian: -1 } }, choices: [go('a1_vivian')] },
  a1_vivian: { loc: home, mood: 'rain', fx: { clue: ['story'] }, choices: [
    go('a1_money', { fx: { money: 200 } }),
    roll('charm', 8, 'a1_truth', 'a1_cold'),
    go('a1_fair', { if: 'pi', fx: { money: 25 } }),
    go('a1_fair', { if: 'rep' })
  ] },
  a1_money: { loc: home, mood: 'rain', choices: [go('d1_meet')] },
  a1_truth: { loc: home, mood: 'rain', fx: { trust: { vivian: 1 }, flag: ['fear'] }, choices: [go('d1_meet')] },
  a1_cold: { loc: home, mood: 'rain', fx: { trust: { vivian: -1 } }, choices: [go('d1_meet')] },
  a1_fair: { loc: home, mood: 'rain', fx: { trust: { vivian: 1 } }, choices: [go('d1_meet')] },

  hub1: { act: 1, loc: home, mood: 'rain',
    hub: { slots: [['mon', '23:50'], ['tue', '01:30']], next: 'd1_report' },
    choices: [
      go('m1_morgue', { lead: 'morgue' }),
      go('p1_pier', { lead: 'pier' }),
      go('c1_club', { lead: 'club' }),
      go('j1_mail', { lead: 'courier', if: 'rep' }),
      go('d1_send', { if: 'f.partner & !f.sent_hub1' })
    ] },

  m1_morgue: { loc: 'morgue', mood: 'smoke', choices: [
    roll('charm', 8, 'm1_alone', 'm1_brannigan'),
    go('m1_alone', { if: 'money>=10', fx: { money: -10 } }),
    roll('street', 8, 'm1_alone', 'm1_brannigan')
  ] },
  m1_alone: { loc: 'morgue', mood: 'smoke', fx: { clue: ['lungs'] }, choices: [
    roll('nose', 8, 'm1_key', 'm1_nokey'),
    go('m1_decent')
  ] },
  m1_key: { loc: 'morgue', mood: 'smoke', fx: { item: ['locker_key'] }, choices: back },
  m1_nokey: { loc: 'morgue', mood: 'smoke', choices: back },
  m1_decent: { loc: 'morgue', mood: 'smoke', fx: { luck: 1 }, choices: back },
  m1_brannigan: { loc: 'morgue', mood: 'smoke', choices: [
    roll('nerve', 8, 'm1_brannigan_ok', 'm1_brannigan_out'),
    go('hub')
  ] },
  m1_brannigan_ok: { loc: 'morgue', mood: 'smoke', fx: { clue: ['lungs'], trust: { brannigan: 1 } }, choices: back },
  m1_brannigan_out: { loc: 'morgue', mood: 'smoke', fx: { heat: 1, trust: { brannigan: -1 } }, choices: back },

  p1_pier: { loc: 'pier', mood: 'fog', fx: { clue: ['waterline'] }, choices: [
    roll('street', 9, 'p1_hold', 'p1_caught'),
    roll('charm', 9, 'p1_hold', 'p1_caught'),
    go('p1_gus'),
    go('hub')
  ] },
  p1_gus: { loc: 'pier', mood: 'fog', fx: { flag: ['gus'] }, choices: [
    roll('street', 8, 'p1_hold', 'p1_caught'),
    go('hub')
  ] },
  p1_hold: { loc: 'pier', mood: 'fog', fx: { clue: ['empty_hold'] }, choices: [
    go('p1_photo', { if: 'i.camera' }),
    roll('nose', 8, 'p1_overheard', 'p1_caught'),
    go('hub')
  ] },
  p1_photo: { loc: 'pier', mood: 'fog', fx: { clue: ['photos'] }, choices: back },
  p1_overheard: { loc: 'pier', mood: 'fog', fx: { clue: ['twelve'] }, choices: back },
  p1_caught: { loc: 'pier', mood: 'fog', fx: { flag: ['met_dutch'] }, choices: [
    roll('fists', 9, 'p1_fight', 'p1_beaten', { gun: true }),
    roll('nerve', 9, 'p1_talk', 'p1_beaten'),
    go('p1_swim')
  ] },
  p1_fight: { loc: 'pier', mood: 'fog', fx: { heat: 1, money: 40 }, choices: back },
  p1_talk: { loc: 'pier', mood: 'fog', choices: back },
  p1_beaten: { loc: 'pier', mood: 'fog', fx: { hp: -3, heat: 1 }, choices: back },
  p1_swim: { loc: 'pier', mood: 'fog', fx: { hp: -2 }, choices: back },

  c1_club: { loc: 'club', mood: 'smoke', choices: [
    roll('charm', 8, 'c1_ruby', 'c1_cold'),
    go('c1_ruby', { if: 'money>=20', fx: { money: -20 } }),
    go('c1_blunt')
  ] },
  c1_ruby: { loc: 'club', mood: 'smoke', fx: { clue: ['sister'], flag: ['ruby'], trust: { ruby: 1 } }, choices: [
    go('c1_who'),
    go('c1_promise')
  ] },
  c1_who: { loc: 'club', mood: 'smoke', fx: { flag: ['knows_vivian'] }, choices: back },
  c1_promise: { loc: 'club', mood: 'smoke', fx: { flag: ['promise'], trust: { ruby: 1 }, luck: 1 }, choices: back },
  c1_blunt: { loc: 'club', mood: 'smoke', fx: { clue: ['sister'], flag: ['ruby'], trust: { ruby: -1 } }, choices: back },
  c1_cold: { loc: 'club', mood: 'smoke', fx: { flag: ['ruby'] }, choices: back },

  a1_home: { loc: home, mood: 'rain', at: ['tue', '03:20'], choices: [
    go('a1_bribe', { fx: { money: 5000 } }),
    roll('nerve', 8, 'a1_thrown', 'a1_thorne_wins'),
    roll('nose', 8, 'a1_thorne_read', 'a1_thorne_wins')
  ] },
  a1_bribe: { loc: home, mood: 'rain', fx: { flag: ['bought'], clue: ['band'], heat: -1 }, choices: [go('d1_envelope', { if: 'f.partner' }), go('hub2', { if: '!f.partner' })] },
  a1_thrown: { loc: home, mood: 'rain', fx: { clue: ['card'], heat: 1, luck: 1 }, choices: [go('hub2')] },
  a1_thorne_read: { loc: home, mood: 'rain', fx: { clue: ['card'] }, choices: [go('hub2')] },
  a1_thorne_wins: { loc: home, mood: 'rain', fx: { heat: 1 }, choices: [go('hub2')] },

  /* ---------- Act two. Tuesday and Wednesday ---------- */
  hub2: { act: 2, loc: home, mood: 'fog', at: ['tue', '09:00'],
    hub: { slots: [['tue', '10:30'], ['tue', '17:00'], ['wed', '10:15'], ['wed', '16:40']], next: 'd2_report' },
    choices: [
      go('w2_bank', { lead: 'wallst' }),
      go('u2_un', { lead: 'un' }),
      go('v2_house', { lead: 'mansion' }),
      go('l2_penn', { lead: 'penn', if: 'i.locker_key' }),
      go('b2_police', { lead: 'police' }),
      go('r2_harlem', { lead: 'harlem', if: 'f.ruby' }),
      go('g2_coney', { lead: 'coney', if: 'f.gus' }),
      go('k2_courier', { lead: 'courier' }),
      go('j2_bar', { lead: 'bar', if: 'rep & f.walt' }),
      go('d2_send', { if: 'f.partner & !f.sent_hub2' })
    ] },

  w2_bank: { loc: 'wallst', mood: 'fog', choices: [
    go('w2_abel', { if: 'c.band' }),
    roll('charm', 9, 'w2_records', 'w2_thrown'),
    roll('street', 10, 'w2_records', 'w2_thrown'),
    go('w2_crane')
  ] },
  w2_abel: { loc: 'wallst', mood: 'smoke', choices: [go('w2_records')] },
  w2_records: { loc: 'wallst', mood: 'smoke', fx: { clue: ['payments'] }, choices: [
    roll('nose', 9, 'w2_fund', 'w2_alarm'),
    go('hub')
  ] },
  w2_fund: { loc: 'wallst', mood: 'smoke', fx: { clue: ['fund'] }, choices: back },
  w2_alarm: { loc: 'wallst', mood: 'smoke', fx: { heat: 1 }, choices: back },
  w2_crane: { loc: 'wallst', mood: 'smoke', choices: [
    roll('nerve', 9, 'w2_crane_break', 'w2_thrown'),
    go('hub')
  ] },
  w2_crane_break: { loc: 'wallst', mood: 'smoke', fx: { clue: ['payments'], flag: ['crane_scared'], heat: 1 }, choices: back },
  w2_thrown: { loc: 'wallst', mood: 'fog', fx: { heat: 1 }, choices: back },

  u2_un: { loc: 'un', mood: 'fog', choices: [
    roll('charm', 8, 'u2_lena', 'u2_wary'),
    roll('nerve', 8, 'u2_consul', 'u2_guard')
  ] },
  u2_lena: { loc: 'un', mood: 'fog', fx: { clue: ['telegram'], trust: { lena: 1 } }, choices: [
    go('u2_ask'),
    go('u2_hint')
  ] },
  u2_ask: { loc: 'un', mood: 'fog', fx: { flag: ['lena_ready'], trust: { lena: 1 } }, choices: back },
  u2_hint: { loc: 'un', mood: 'fog', fx: { clue: ['toast'] }, choices: back },
  u2_wary: { loc: 'un', mood: 'fog', fx: { clue: ['toast'] }, choices: back },
  u2_consul: { loc: 'un', mood: 'smoke', fx: { clue: ['toast'] }, choices: [
    roll('nose', 9, 'u2_papers', 'u2_guard'),
    go('hub')
  ] },
  u2_papers: { loc: 'un', mood: 'smoke', fx: { clue: ['telegram'] }, choices: back },
  u2_guard: { loc: 'un', mood: 'fog', fx: { heat: 1 }, choices: back },

  v2_house: { loc: 'mansion', mood: 'fog', choices: [
    go('v2_confront', { if: 'c.sister' }),
    roll('charm', 10, 'v2_close', 'v2_smoke'),
    roll('nose', 9, 'v2_desk', 'v2_smoke')
  ] },
  v2_confront: { loc: 'mansion', mood: 'fog', fx: { clue: ['books'], flag: ['unmasked'] }, choices: [
    go('v2_deal'),
    roll('nerve', 9, 'v2_accuse', 'v2_smoke')
  ] },
  v2_deal: { loc: 'mansion', mood: 'fog', fx: { trust: { vivian: 2 }, flag: ['deal'] }, choices: back },
  v2_accuse: { loc: 'mansion', mood: 'fog', fx: { flag: ['thorne_killer'], trust: { vivian: 1 } }, choices: back },
  v2_close: { loc: 'mansion', mood: 'fog', fx: { trust: { vivian: 2 }, flag: ['kissed'] }, choices: back },
  v2_desk: { loc: 'mansion', mood: 'fog', fx: { clue: ['books'], trust: { vivian: -1 } }, choices: back },
  v2_smoke: { loc: 'mansion', mood: 'fog', fx: { heat: 1, trust: { vivian: -1 } }, choices: back },

  l2_penn: { loc: 'penn', mood: 'smoke', choices: [
    roll('nose', 8, 'l2_open', 'l2_ambush'),
    roll('street', 8, 'l2_open', 'l2_ambush'),
    go('l2_ambush')
  ] },
  l2_open: { loc: 'penn', mood: 'smoke', fx: { clue: ['ledger'], lose: ['locker_key'] }, choices: [
    go('l2_copy', { if: 'money>=15', fx: { money: -15 } }),
    go('hub')
  ] },
  l2_copy: { loc: 'penn', mood: 'fog', fx: { flag: ['copy'] }, choices: back },
  l2_ambush: { loc: 'penn', mood: 'smoke', choices: [
    roll('fists', 9, 'l2_open', 'l2_lost', { gun: true }),
    roll('street', 9, 'l2_open', 'l2_lost')
  ] },
  l2_lost: { loc: 'penn', mood: 'smoke', fx: { hp: -3, clue: ['page'], lose: ['locker_key'], heat: 1 }, choices: back },

  b2_police: { loc: 'police', mood: 'smoke', choices: [
    go('b2_open', { if: 'c.lungs' }),
    roll('charm', 9, 'b2_open', 'b2_shut'),
    roll('nose', 8, 'b2_order', 'b2_shut')
  ] },
  b2_open: { loc: 'police', mood: 'smoke', fx: { clue: ['order'], trust: { brannigan: 1 } }, choices: [
    roll('nerve', 8, 'b2_ally', 'b2_shut'),
    go('hub')
  ] },
  b2_ally: { loc: 'police', mood: 'smoke', fx: { flag: ['ally'], trust: { brannigan: 1 } }, choices: back },
  b2_order: { loc: 'police', mood: 'smoke', fx: { clue: ['order'] }, choices: back },
  b2_shut: { loc: 'police', mood: 'smoke', fx: { heat: 1, trust: { brannigan: -1 } }, choices: back },

  r2_harlem: { loc: 'harlem', mood: 'fog', fx: { clue: ['sister'] }, choices: [
    go('r2_key', { if: '!i.locker_key & !c.ledger & !c.page' }),
    go('r2_stay'),
    roll('charm', 8, 'r2_safe', 'r2_stubborn')
  ] },
  r2_key: { loc: 'harlem', mood: 'fog', fx: { item: ['locker_key'], trust: { ruby: 1 } }, choices: back },
  r2_stay: { loc: 'harlem', mood: 'fog', fx: { hp: 4, trust: { ruby: 1 } }, choices: back },
  r2_safe: { loc: 'harlem', mood: 'fog', fx: { flag: ['ruby_safe'], trust: { ruby: 1 } }, choices: back },
  r2_stubborn: { loc: 'harlem', mood: 'fog', fx: { hp: 1 }, choices: back },

  g2_coney: { loc: 'coney', mood: 'fog', choices: [
    roll('charm', 8, 'g2_witness', 'g2_bolt'),
    roll('nose', 8, 'g2_saved', 'g2_bolt')
  ] },
  g2_saved: { loc: 'coney', mood: 'fog', fx: { flag: ['gus_owes'] }, choices: [go('g2_witness')] },
  g2_witness: { loc: 'coney', mood: 'smoke', fx: { clue: ['witness'] }, choices: [
    go('g2_train', { if: 'money>=20', fx: { money: -20 } }),
    go('hub')
  ] },
  g2_train: { loc: 'coney', mood: 'fog', fx: { flag: ['gus_safe'], luck: 1 }, choices: back },
  g2_bolt: { loc: 'coney', mood: 'fog', fx: { hp: -2, heat: 1 }, choices: back },

  k2_courier: { loc: 'courier', mood: 'smoke', choices: [
    roll('nose', 8, 'k2_photo', 'k2_dust'),
    roll('nerve', 8, 'k2_promise', 'k2_doubt')
  ] },
  k2_photo: { loc: 'courier', mood: 'smoke', fx: { clue: ['archive'] }, choices: [
    go('k2_promise'),
    go('hub')
  ] },
  k2_dust: { loc: 'courier', mood: 'smoke', choices: back },
  k2_promise: { loc: 'courier', mood: 'smoke', fx: { flag: ['hattie'] }, choices: back },
  k2_doubt: { loc: 'courier', mood: 'smoke', choices: back },

  /* ---------- Act three. Wednesday night ---------- */
  a3_car: { act: 3, loc: home, mood: 'rain', at: ['wed', '22:40'], choices: [
    go('a3_warehouse', { if: 'heat>=4' }),
    go('a3_senator', { if: 'heat<4' }),
    roll('fists', 10, 'a3_driver', 'a3_warehouse', { gun: true })
  ] },
  a3_driver: { loc: home, mood: 'rain', fx: { flag: ['upper'], luck: 1 }, choices: [go('a3_senator')] },
  a3_warehouse: { loc: 'warehouse', mood: 'smoke', fx: { hp: -1 }, choices: [
    roll('street', 9, 'a3_escape', 'a3_beaten'),
    roll('nerve', 9, 'a3_doubt', 'a3_beaten'),
    go('d3_rescue', { if: 'f.partner & t.partner>=2' })
  ] },
  a3_escape: { loc: 'warehouse', mood: 'fog', fx: { luck: 1 }, choices: [go('a3_senator')] },
  a3_doubt: { loc: 'warehouse', mood: 'smoke', fx: { flag: ['dutch_doubt'] }, choices: [go('a3_senator')] },
  a3_beaten: { loc: 'warehouse', mood: 'smoke', fx: { hp: -2 }, choices: [go('a3_senator')] },
  a3_senator: { loc: 'tower', mood: 'smoke', at: ['wed', '23:55'], choices: [
    go('end_florida'),
    go('a3_fund', { if: 'c.fund' }),
    roll('nerve', 9, 'a3_bluff', 'a3_smile'),
    roll('street', 9, 'a3_letter', 'a3_smile')
  ] },
  a3_fund: { loc: 'tower', mood: 'smoke', fx: { clue: ['confession'] }, choices: [go('a3_phone')] },
  a3_bluff: { loc: 'tower', mood: 'smoke', fx: { clue: ['twelve'], luck: 1 }, choices: [go('a3_phone')] },
  a3_letter: { loc: 'tower', mood: 'smoke', fx: { clue: ['letter'] }, choices: [go('a3_phone')] },
  a3_smile: { loc: 'tower', mood: 'smoke', fx: { hp: -1 }, choices: [go('a3_phone')] },
  a3_phone: { loc: home, mood: 'rain', at: ['thu', '01:10'], choices: [
    go('a3_ruby', { if: 'f.ruby & !f.ruby_safe' }),
    go('a3_viv', { if: '!f.ruby' }),
    go('a3_viv', { if: 'f.ruby_safe' })
  ] },
  a3_ruby: { loc: 'bridge', mood: 'fog', at: ['thu', '02:00'], choices: [
    go('a3_trade', { if: 'c.ledger & f.copy' }),
    go('a3_trade_lost', { if: 'c.ledger & !f.copy', fx: { loseClue: ['ledger'] } }),
    go('a3_cops', { if: 'f.ally' }),
    go('a3_turn', { if: 'f.dutch_doubt' }),
    roll('nerve', 10, 'a3_saved', 'a3_dead'),
    roll('fists', 10, 'a3_saved', 'a3_dead', { gun: true }),
    go('d3_bridge', { if: 'f.partner & t.partner>=4' })
  ] },
  a3_trade: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved'], trust: { ruby: 2 } }, choices: [go('hub3')] },
  a3_trade_lost: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved'], trust: { ruby: 2 } }, choices: [go('hub3')] },
  a3_cops: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved'], trust: { ruby: 1, brannigan: 1 } }, choices: [go('hub3')] },
  a3_turn: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved', 'dutch_turned'], trust: { ruby: 1 } }, choices: [go('hub3')] },
  a3_saved: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_saved'], trust: { ruby: 2 }, hp: -1 }, choices: [go('hub3')] },
  a3_dead: { loc: 'bridge', mood: 'fog', fx: { flag: ['ruby_dead'], hp: -2 }, choices: [go('hub3')] },
  a3_viv: { loc: 'bridge', mood: 'fog', at: ['thu', '02:00'], choices: [
    go('a3_viv_book', { if: 't.vivian>=1' }),
    roll('charm', 9, 'a3_viv_book', 'a3_viv_gone'),
    go('a3_viv_lisbon')
  ] },
  a3_viv_book: { loc: 'bridge', mood: 'fog', fx: { clue: ['books', 'letter'], trust: { vivian: 1 } }, choices: [go('hub3')] },
  a3_viv_gone: { loc: 'bridge', mood: 'fog', choices: [go('hub3')] },
  a3_viv_lisbon: { loc: 'bridge', mood: 'fog', fx: { flag: ['lisbon', 'kissed'], trust: { vivian: 2 } }, choices: [go('hub3')] },

  /* ---------- Act four. Thursday night ---------- */
  hub3: { act: 4, loc: home, mood: 'snow', at: ['thu', '18:00'],
    hub: { slots: [['thu', '21:30']], next: 'a4_dawn' },
    choices: [
      go('f_pier', { lead: 'pier' }),
      go('f_air', { lead: 'idlewild' }),
      go('f_press', { lead: 'courier' }),
      go('f_un', { lead: 'un', if: 'f.lena_ready' }),
      go('j3_radio', { lead: 'radio', if: 'rep & f.air | rep & f.decoy' }),
      go('d3_plan', { if: 'f.partner & !f.sent_hub3 & t.partner>=0' }),
      go('f_pair', { lead: 'court', if: 'f.forgiven & t.partner>=2 & !f.sent_hub3' }),
      go('d3_quarrel', { if: 'f.partner & t.partner<0 & !s.d3_quarrel' })
    ] },

  f_pier: { loc: 'pier', mood: 'snow', at: ['thu', '22:30'], choices: [
    go('f_raid', { if: 'f.ally' }),
    go('f_crate', { if: 'f.dutch_turned' }),
    roll('street', 10, 'f_crate', 'f_dutch'),
    roll('charm', 10, 'f_crate', 'f_dutch')
  ] },
  f_crate: { loc: 'pier', mood: 'snow', fx: { clue: ['rifles'] }, choices: [
    go('f_photo', { if: 'i.camera' }),
    roll('fists', 8, 'f_sunk', 'f_dutch'),
    go('a4_dawn')
  ] },
  f_photo: { loc: 'pier', mood: 'snow', fx: { clue: ['photos'] }, choices: [
    roll('fists', 8, 'f_sunk', 'f_dutch'),
    go('a4_dawn')
  ] },
  f_dutch: { loc: 'pier', mood: 'snow', fx: { hp: -2 }, choices: [
    roll('fists', 10, 'f_sunk', 'end_river', { gun: true }),
    roll('nerve', 10, 'f_sunk', 'end_river')
  ] },
  f_raid: { loc: 'pier', mood: 'snow', fx: { clue: ['rifles'], flag: ['stopped'] }, choices: [go('a4_dawn')] },
  f_sunk: { loc: 'pier', mood: 'snow', fx: { clue: ['rifles'], flag: ['stopped'] }, choices: [go('a4_dawn')] },

  f_air: { loc: 'idlewild', mood: 'snow', at: ['thu', '21:45'], choices: [
    go('f_vivian'),
    roll('fists', 9, 'f_suitcase', 'f_air_lost', { gun: true }),
    go('end_lisbon', { if: 'f.lisbon' })
  ] },
  f_vivian: { loc: 'idlewild', mood: 'snow', choices: [
    go('f_viv_turn', { if: 't.vivian>=2' }),
    roll('charm', 10, 'f_viv_turn', 'f_viv_shot'),
    roll('nerve', 9, 'f_viv_turn', 'f_viv_shot'),
    go('f_viv_free')
  ] },
  f_viv_turn: { loc: 'idlewild', mood: 'snow', fx: { clue: ['books', 'suitcase'], flag: ['testifies'] }, choices: [go('a4_dawn')] },
  f_viv_shot: { loc: 'idlewild', mood: 'snow', fx: { hp: -4, clue: ['suitcase'] }, choices: [go('a4_dawn')] },
  f_viv_free: { loc: 'idlewild', mood: 'snow', fx: { clue: ['suitcase'], luck: 1 }, choices: [go('a4_dawn')] },
  f_suitcase: { loc: 'idlewild', mood: 'snow', fx: { clue: ['suitcase'], hp: -1 }, choices: [go('a4_dawn')] },
  f_air_lost: { loc: 'idlewild', mood: 'snow', fx: { hp: -3 }, choices: [go('a4_dawn')] },

  f_press: { loc: 'courier', mood: 'smoke', at: ['thu', '23:50'], choices: [
    go('f_roll', { if: 'f.hattie' }),
    go('f_umbrella', { if: 'c.witness' }),
    roll('nerve', 10, 'f_roll', 'f_injunction'),
    roll('fists', 10, 'f_roll', 'f_injunction')
  ] },
  f_umbrella: { loc: 'courier', mood: 'smoke', fx: { flag: ['thorne_broke'] }, choices: [go('f_roll')] },
  f_roll: { loc: 'courier', mood: 'smoke', fx: { flag: ['printed'] }, choices: [go('a4_dawn')] },
  f_injunction: { loc: 'courier', mood: 'smoke', fx: { hp: -1 }, choices: [go('a4_dawn')] },

  f_un: { loc: 'un', mood: 'snow', at: ['thu', '21:00'], choices: [
    go('f_un_read'),
    roll('nerve', 9, 'f_un_you', 'f_un_cut')
  ] },
  f_un_read: { loc: 'un', mood: 'snow', fx: { flag: ['world'] }, choices: [go('a4_dawn')] },
  f_un_you: { loc: 'un', mood: 'snow', fx: { flag: ['world'], clue: ['confession'] }, choices: [go('a4_dawn')] },
  f_un_cut: { loc: 'un', mood: 'snow', fx: { heat: 1 }, choices: [go('a4_dawn')] },

  a4_dawn: { loc: home, mood: 'snow', at: ['fri', '06:15'], grants: [
    ['f.ok_hub3_pier', { clue: ['rifles'], flag: ['stopped'], trust: { partner: 1 } }],
    ['f.ok_hub3_idlewild', { clue: ['suitcase'], trust: { partner: 1 } }],
    ['f.ok_hub3_courier', { flag: ['printed'], trust: { partner: 1 } }]
  ], choices: [{ route: [
    ['f.onair & proof>=6', 'end_air'],
    ['f.world & proof>=6', 'end_assembly'],
    ['f.testifies & proof>=7', 'end_witness'],
    ['f.printed & proof>=8', 'end_edition'],
    ['f.stopped & f.hattie & proof>=8', 'end_edition'],
    ['f.stopped', 'end_harbor'],
    ['f.world | f.onair', 'end_small'],
    ['f.printed', 'end_small'],
    ['f.testifies', 'end_small'],
    ['proof>=8', 'a4_last'], // a strong case and nowhere to tell it: one more door
    ['', 'end_war']
  ] }] },

  a4_last: { loc: home, mood: 'snow', at: ['fri', '06:25'], choices: [
    go('end_edition', { if: 'f.hattie & !f.no_hub3_courier & !s.f_injunction' }),
    roll('nerve', 9, 'end_edition', 'end_small', { if: '!f.hattie & !f.no_hub3_courier & !s.f_injunction' }),
    go('a4_oath', { if: 'f.forgiven & t.partner>=2' }),
    roll('charm', 9, 'a4_clerk', 'end_small'),
    go('end_small'),
    go('a4_voice', { if: 'f.lena_ready & !s.f_un' })
  ] },
  a4_voice: { loc: 'un', mood: 'snow', at: ['fri', '10:00'], fx: { flag: ['world'] }, choices: [go('end_assembly')] },
  a4_clerk: { loc: 'court', mood: 'snow', at: ['fri', '08:40'], fx: { luck: 1 }, choices: [go('end_edition')] },
  end_edition: { loc: home, mood: 'snow', at: ['fri', '07:00'], ending: 'edition', choices: [] },
  end_assembly: { loc: 'un', mood: 'snow', at: ['fri', '07:00'], ending: 'assembly', choices: [] },
  end_witness: { loc: 'police', mood: 'snow', at: ['fri', '09:00'], ending: 'witness', choices: [] },
  end_harbor: { loc: 'pier', mood: 'snow', at: ['fri', '07:00'], ending: 'harbor', choices: [] },
  end_small: { loc: home, mood: 'snow', at: ['fri', '07:00'], ending: 'small', choices: [] },
  end_war: { loc: home, mood: 'snow', at: ['fri', '07:00'], ending: 'war', choices: [] },
  end_florida: { loc: 'tower', mood: 'smoke', ending: 'florida', choices: [] },
  end_lisbon: { loc: 'idlewild', mood: 'snow', ending: 'lisbon', choices: [] },
  end_river: { mood: 'fog', ending: 'river', choices: [] },

  ...journalist,
  ...partner,
  ...case2
}

/** Endings of each case. `air` belongs to the reporter alone. */
export const ENDINGS = {
  1: ['edition', 'assembly', 'witness', 'pair', 'air', 'harbor', 'small', 'lisbon', 'florida', 'war', 'river'],
  2: ENDINGS2
}
/** Endings that leave a hero in New York with something to come back to. */
export const OPENS_CASE_2 = ['edition', 'assembly', 'witness', 'pair', 'air', 'harbor', 'small', 'war']
