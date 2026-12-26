/**
 * The second case, April 1954. It opens with whatever the first one left behind:
 * conditions starting with w. read the flags and the ending carried over in state.past.
 */
const go = (to, extra = {}) => ({ to, ...extra })
const roll = (skill, dc, ok, fail, extra = {}) => ({ check: { skill, dc }, ok, fail, ...extra })
const home = { pi: 'office', rep: 'courier' }
const back = [go('hub')]
/** The case is won; there is an hour to bring the man himself, if his girl is safe with you. */
const recess = { route: [['f.mina_safe', 'k_c3'], ['', 'kend_price']] }

export const START2 = 'k_start'
export const ENDINGS2 = ['hand', 'price', 'silence', 'forgery']

export default {
  k_start: { case: 2, act: 1, loc: home, mood: 'rain', at: ['fri', '17:40'], fx: { flag: ['partner'], assist: 1 }, choices: [roll('nose', 8, 'k_letter_ok', 'k_letter_no'), go('k_abel')] },
  k_letter_ok: { loc: home, mood: 'rain', fx: { clue: ['pencil'] }, choices: [go('k_abel')] },
  k_letter_no: { loc: home, mood: 'rain', choices: [go('k_abel')] },
  k_abel: { loc: home, mood: 'rain', fx: { clue: ['deadhand'] }, choices: [go('khub1')] },

  khub1: { loc: home, mood: 'rain', hub: { slots: [['fri', '18:30'], ['sat', '10:00']], next: 'kd1_report' }, choices: [
    go('k_grave', { lead: 'grave' }),
    go('k_pens', { lead: 'pens' }),
    go('k_harlem', { lead: 'harlem' }),
    go('k_vivian', { lead: 'prison', if: 'w.testifies' }),
    go('k_lena', { lead: 'un', if: '!w.testifies' }),
    go('kd1_send', { if: 'f.partner & !f.sent_khub1' })
  ] },
  k_grave: { loc: 'grave', mood: 'rain', choices: [roll('nose', 8, 'k_grave_card', 'k_grave_man'), roll('nerve', 8, 'k_grave_girl', 'k_grave_man')] },
  k_grave_card: { loc: 'grave', mood: 'rain', fx: { clue: ['cardboard'] }, choices: back },
  k_grave_girl: { loc: 'grave', mood: 'rain', fx: { clue: ['mina'], flag: ['mina'] }, choices: back },
  k_grave_man: { loc: 'grave', mood: 'rain', fx: { heat: 1 }, choices: back },
  k_pens: { loc: 'pens', mood: 'smoke', choices: [roll('charm', 8, 'k_pens_ok', 'k_pens_no'), go('k_pens_ok', { if: 'money>=20', fx: { money: -20 } })] },
  k_pens_ok: { loc: 'pens', mood: 'smoke', fx: { clue: ['ink'] }, choices: back },
  k_pens_no: { loc: 'pens', mood: 'smoke', choices: back },
  k_harlem: { loc: 'harlem', mood: 'rain', fx: { clue: ['specimen'] }, choices: [go('k_harlem_tea', { if: '!w.ruby_dead' }), go('hub')] },
  k_harlem_tea: { loc: 'harlem', mood: 'rain', fx: { luck: 1, trust: { ruby: 1 } }, choices: back },
  k_vivian: { loc: 'prison', mood: 'smoke', fx: { clue: ['numbers'], trust: { vivian: 1 } }, choices: back },
  k_lena: { loc: 'un', mood: 'fog', fx: { clue: ['grammar'], trust: { lena: 1 } }, choices: back },

  k_own: { act: 2, loc: home, mood: 'rain', at: ['sat', '23:10'], choices: [
    roll('nose', 8, 'k_own_mark', 'k_own_no'),
    roll('nerve', 8, 'k_own_horn', 'k_own_no'),
    go('k_own_burn')
  ] },
  k_own_mark: { loc: home, mood: 'rain', fx: { clue: ['mark'] }, choices: [go('khub2')] },
  k_own_horn: { loc: home, mood: 'rain', fx: { clue: ['horn'] }, choices: [go('khub2')] },
  k_own_burn: { loc: home, mood: 'rain', fx: { luck: -1 }, choices: [go('khub2')] },
  k_own_no: { loc: home, mood: 'rain', fx: { heat: 1 }, choices: [go('khub2')] },

  khub2: { loc: home, mood: 'fog', hub: { slots: [['sun', '09:00'], ['sun', '13:30'], ['sun', '17:00']], next: 'kd2_report' }, choices: [
    go('k_loft', { lead: 'loft' }),
    go('k_ellis', { lead: 'ellis', if: 'c.ink | c.horn | c.visitors | f.mina | f.ellis' }),
    go('k_brannigan', { lead: 'police' }),
    go('k_hattie', { lead: 'courier' }),
    go('kd2_send', { if: 'f.partner & !f.sent_khub2' })
  ] },
  k_loft: { loc: 'loft', mood: 'smoke', choices: [roll('nose', 8, 'k_loft_ok', 'k_loft_trap'), roll('street', 8, 'k_loft_ok', 'k_loft_trap')] },
  k_loft_ok: { loc: 'loft', mood: 'smoke', fx: { clue: ['drafts'], flag: ['ellis'] }, choices: back },
  k_loft_trap: { loc: 'loft', mood: 'smoke', choices: [roll('fists', 9, 'k_loft_ok', 'k_loft_lost', { gun: true }), roll('street', 9, 'k_loft_ok', 'k_loft_lost')] },
  k_loft_lost: { loc: 'loft', mood: 'smoke', fx: { hp: -3, flag: ['ellis'], heat: 1 }, choices: back },
  k_ellis: { loc: 'ellis', mood: 'fog', choices: [
    go('k_fein_yes', { if: 'f.mina' }),
    go('k_fein_yes', { if: 'c.mark' }),
    roll('charm', 9, 'k_fein_yes', 'k_fein_no')
  ] },
  k_fein_yes: { loc: 'ellis', mood: 'fog', fx: { clue: ['fein'], flag: ['fein'] }, choices: [go('k_fein_deal'), go('hub')] },
  k_fein_deal: { loc: 'ellis', mood: 'fog', fx: { flag: ['fein_deal'], luck: 1 }, choices: back },
  k_fein_no: { loc: 'ellis', mood: 'fog', choices: back },
  k_brannigan: { loc: 'police', mood: 'smoke', choices: [go('k_bran_ok', { if: 'w.ally' }), roll('nerve', 8, 'k_bran_ok', 'k_bran_no'), roll('charm', 8, 'k_bran_ok', 'k_bran_no')] },
  k_bran_ok: { loc: 'police', mood: 'smoke', fx: { clue: ['visitors'], flag: ['escort'], trust: { brannigan: 1 } }, choices: back },
  k_bran_no: { loc: 'police', mood: 'smoke', fx: { trust: { brannigan: -1 } }, choices: back },
  k_hattie: { loc: 'courier', mood: 'smoke', choices: [go('k_hat_ok', { if: 'c.specimen' }), roll('nose', 8, 'k_hat_ok', 'k_hat_no')] },
  k_hat_ok: { loc: 'courier', mood: 'smoke', fx: { clue: ['enlarged'] }, choices: back },
  k_hat_no: { loc: 'courier', mood: 'smoke', choices: back },

  k_call: { act: 3, loc: home, mood: 'rain', at: ['sun', '21:00'], choices: [go('k_clock')] },
  k_clock: { loc: 'grand', mood: 'smoke', at: ['sun', '23:00'], choices: [
    go('k_clock_cops', { if: 'f.escort' }),
    roll('street', 9, 'k_clock_trick', 'k_clock_bad'),
    roll('nerve', 9, 'k_clock_ok', 'k_clock_bad'),
    go('kend_silence'),
    go('k_clock_pair', { if: 'f.partner & t.partner>=3' })
  ] },
  k_clock_cops: { loc: 'grand', mood: 'smoke', fx: { flag: ['mina_safe'] }, choices: [go('k_court')] },
  k_clock_trick: { loc: 'grand', mood: 'smoke', fx: { flag: ['mina_safe'], clue: ['lefthand'] }, choices: [go('k_court')] },
  k_clock_ok: { loc: 'grand', mood: 'smoke', fx: { flag: ['mina_safe'], luck: 1 }, choices: [go('k_court')] },
  k_clock_bad: { loc: 'grand', mood: 'smoke', fx: { hp: -3 }, choices: [go('k_court')] },

  // The order of these choices matches k_court.c in both languages.
  k_court: { act: 4, loc: 'court', mood: 'smoke', at: ['mon', '10:00'], choices: [
    go('k_c1_ok', { if: 'c.specimen' }),
    go('k_c1_ok', { if: 'c.pencil | c.ink' }),
    go('k_c1_ok', { if: 'c.enlarged' }),
    go('k_c1_ok', { if: 'c.numbers | c.grammar' }),
    roll('nerve', 9, 'k_c1_ok', 'k_c1_no')
  ] },
  k_c1_ok: { loc: 'court', mood: 'smoke', choices: [
    go('k_c2_fein', { if: 'f.fein & f.mina_safe' }),
    go('k_c2_trap', { if: 'c.lefthand' }),
    go('k_c2_mark', { if: 'c.mark' }),
    roll('nerve', 10, 'k_c2_trap2', 'k_c1_no')
  ] },
  k_c1_no: { loc: 'court', mood: 'smoke', fx: { heat: 1 }, choices: [
    go('k_c2_fein', { if: 'f.fein & f.mina_safe' }),
    go('kend_forgery')
  ] },
  k_c2_fein: { loc: 'court', mood: 'smoke', fx: { flag: ['stood'] }, choices: [{ route: [['f.fein_deal | proof>=8', 'kend_hand'], ['', 'kend_price']] }] },
  k_c2_trap: { loc: 'court', mood: 'smoke', choices: [recess] },
  k_c2_trap2: { loc: 'court', mood: 'smoke', choices: [recess] },
  k_c2_mark: { loc: 'court', mood: 'smoke', choices: [recess] },
  k_c3: { loc: 'court', mood: 'smoke', at: ['mon', '10:50'], choices: [
    go('k_c2_fein', { if: 'f.partner & t.partner>=3' }),
    roll('street', 9, 'k_c2_fein', 'kend_price'),
    go('kend_price')
  ] },

  kend_hand: { loc: 'grave', mood: 'fog', at: ['sun', '09:00'], ending: 'hand', choices: [] },
  kend_price: { loc: 'court', mood: 'rain', at: ['mon', '16:20'], ending: 'price', choices: [] },
  kend_silence: { loc: 'grand', mood: 'smoke', ending: 'silence', choices: [] },
  kend_forgery: { loc: home, mood: 'rain', at: ['mon', '18:00'], ending: 'forgery', choices: [] }
}
