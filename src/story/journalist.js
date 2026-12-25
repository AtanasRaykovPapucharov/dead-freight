/** The reporter's own line: a letter that never reached his desk, and the friend who signed for it. */
const go = (to, extra = {}) => ({ to, ...extra })
const roll = (skill, dc, ok, fail, extra = {}) => ({ check: { skill, dc }, ok, fail, ...extra })
const back = [go('hub')]
const L = 'courier'

export default {
  j1_mail: { loc: L, mood: 'smoke', choices: [roll('charm', 8, 'j1_log', 'j1_shut'), roll('nose', 8, 'j1_log', 'j1_shut')] },
  j1_log: { loc: L, mood: 'smoke', fx: { clue: ['maillog'], flag: ['walt'] }, choices: back },
  j1_shut: { loc: L, mood: 'smoke', fx: { flag: ['walt'] }, choices: back },

  j2_bar: { loc: 'bar', mood: 'smoke', choices: [
    go('j2_confess', { if: 'c.maillog' }),
    roll('nerve', 9, 'j2_confess', 'j2_laugh'),
    roll('charm', 8, 'j2_decoy', 'j2_laugh')
  ] },
  j2_confess: { loc: 'bar', mood: 'smoke', fx: { clue: ['tommy_letter'], flag: ['walt_broke'] }, choices: [go('j2_pact'), go('hub')] },
  j2_pact: { loc: 'bar', mood: 'smoke', fx: { flag: ['air'], luck: 1 }, choices: back },
  j2_decoy: { loc: 'bar', mood: 'smoke', fx: { flag: ['decoy'], heat: -2 }, choices: back },
  j2_laugh: { loc: 'bar', mood: 'smoke', fx: { heat: 1 }, choices: back },

  j_publisher: { act: 3, loc: L, mood: 'smoke', at: ['wed', '22:05'], choices: [
    roll('nerve', 8, 'j_pub_ok', 'j_pub_no'),
    roll('charm', 9, 'j_pub_ok', 'j_pub_no'),
    go('j_pub_no')
  ] },
  j_pub_ok: { loc: L, mood: 'smoke', fx: { clue: ['mortgage'], luck: 1 }, choices: [go('a3_car')] },
  j_pub_no: { loc: L, mood: 'smoke', fx: { heat: 1 }, choices: [go('a3_car')] },

  j3_radio: { loc: 'radio', mood: 'snow', at: ['thu', '21:28'], choices: [
    go('j3_air', { if: 'f.air' }),
    roll('street', 9, 'j3_air', 'j3_cut'),
    roll('charm', 9, 'j3_air', 'j3_cut')
  ] },
  j3_air: { loc: 'radio', mood: 'smoke', fx: { flag: ['onair'] }, choices: [go('j3_letter', { if: 'c.tommy_letter' }), go('a4_dawn')] },
  j3_letter: { loc: 'radio', mood: 'smoke', fx: { flag: ['letter_read'], luck: 1 }, choices: [go('a4_dawn')] },
  j3_cut: { loc: 'radio', mood: 'snow', fx: { hp: -2 }, choices: [go('a4_dawn')] },
  end_air: { loc: 'radio', mood: 'snow', at: ['fri', '07:00'], ending: 'air', choices: [] }
}
