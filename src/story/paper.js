/**
 * The New York Courier: every article that touches the two cases.
 *
 *   date   day of publication
 *   late   true for the afternoon edition, on the stands from three o'clock
 *   page   page in the paper
 *   size   lead (one per issue), story or brief
 *   if     condition from engine.js: what has to have happened for the paper to print it
 *   end    printed only after one of these endings, whatever its date
 *   by     hero (the reporter of the two, player or partner) | walt | desk (no byline)
 *   art    drawing from SceneArt.vue, printed as a halftone
 */
import { test } from './engine.js'

const A = (id, caseNo, date, page, size, extra = {}) => ({ id, case: caseNo, date, page, size, by: 'desk', ...extra })

export const ARTICLES = [
  // ---- the first case
  A('first_ship', 1, '1953-06-23', 1, 'lead', { art: 'pier', by: 'walt', if: 's.k2_photo' }),
  A('drowned', 1, '1953-12-14', 17, 'brief'),
  A('haldane_radio', 1, '1953-12-15', 1, 'lead', { art: 'tower' }),
  A('sails_thursday', 1, '1953-12-15', 4, 'story'),
  A('gala', 1, '1953-12-15', 9, 'brief'),
  A('leaders', 1, '1953-12-16', 1, 'lead'),
  A('hope', 1, '1953-12-16', 1, 'brief'),
  A('pruitt', 1, '1953-12-16', 3, 'story', { by: 'walt' }),
  A('case_closed', 1, '1953-12-16', 19, 'brief'),
  A('brawl', 1, '1953-12-16', 22, 'brief', { if: 's.p1_caught' }),
  A('last_ship', 1, '1953-12-17', 1, 'lead', { art: 'pier' }),
  A('consul', 1, '1953-12-17', 14, 'story', { art: 'airport' }),
  A('carousel', 1, '1953-12-17', 24, 'brief', { if: 's.g2_saved | s.g2_bolt' }),
  A('on_air', 1, '1953-12-17', 30, 'brief', { if: 'rep' }),
  A('clinic', 1, '1953-12-17', 1, 'brief', { late: true, if: 'f.crane_scared' }),
  A('bridge_death', 1, '1953-12-17', 1, 'lead', { late: true, art: 'bridge', if: 'f.ruby_dead' }),
  A('bridge_raid', 1, '1953-12-17', 1, 'story', { late: true, art: 'bridge', if: 's.a3_cops' }),

  A('edition', 1, '1953-12-18', 1, 'lead', { by: 'hero', art: 'pier', end: ['edition'] }),
  A('assembly', 1, '1953-12-18', 1, 'lead', { by: 'hero', art: 'un', if: '!s.a4_voice', end: ['assembly'] }),
  A('herring', 1, '1953-12-18', 1, 'lead', { late: true, by: 'hero', art: 'un', if: 's.a4_voice', end: ['assembly'] }),
  A('witness', 1, '1953-12-18', 1, 'lead', { by: 'hero', art: 'airport', end: ['witness'] }),
  A('oath', 1, '1953-12-18', 1, 'lead', { late: true, art: 'court', end: ['pair'] }),
  A('air', 1, '1953-12-18', 1, 'lead', { end: ['air'] }),
  A('harbor', 1, '1953-12-18', 1, 'lead', { art: 'pier', end: ['harbor'] }),
  A('flood', 1, '1953-12-18', 1, 'lead', { if: '!f.printed', end: ['small', 'war'] }),
  A('pulled', 1, '1953-12-18', 1, 'lead', { late: true, if: 'f.printed', end: ['small'] }),
  A('irregular', 1, '1953-12-18', 5, 'brief', { end: ['small'] }),
  A('obituary', 1, '1953-12-19', 6, 'story', { by: 'hero', end: ['edition', 'assembly', 'witness', 'pair', 'air', 'harbor'] }),
  A('resigns', 1, '1953-12-19', 1, 'lead', { end: ['edition'] }),
  A('vanished', 1, '1953-12-19', 1, 'lead', { art: 'airport', end: ['lisbon'] }),
  A('found_drowned', 1, '1953-12-19', 17, 'brief', { end: ['river'] }),
  A('coup', 1, '1954-01-10', 1, 'lead', { if: '!f.stopped', end: ['war', 'florida', 'lisbon', 'small'] }),
  A('order_restored', 1, '1954-01-15', 8, 'brief', { if: '!f.stopped', end: ['war', 'florida', 'lisbon', 'small'] }),
  A('full_ship', 1, '1954-01-23', 7, 'story', { end: ['edition'] }),
  A('radio_goodbye', 1, '1954-02-12', 1, 'lead', { end: ['air'] }),

  // ---- the second case
  A('dismissal', 2, '1954-04-09', 1, 'lead', { if: 'w.fell' }),
  A('libel', 2, '1954-04-09', 1, 'lead', { if: '!w.fell' }),
  A('dead_letters', 2, '1954-04-10', 1, 'lead', { art: 'cemetery' }),
  A('island', 2, '1954-04-11', 44, 'lead', { art: 'island' }),
  A('recital', 2, '1954-04-11', 52, 'brief'),
  A('judge_rules', 2, '1954-04-12', 1, 'lead', { art: 'court' }),
  A('fire', 2, '1954-04-12', 18, 'brief', { if: 's.k_loft_lost' }),
  A('signs', 2, '1954-04-13', 1, 'lead', { by: 'hero', end: ['hand'] }),
  A('thrown_out', 2, '1954-04-13', 1, 'lead', { by: 'hero', end: ['price'] }),
  A('he_lied', 2, '1954-04-13', 1, 'lead', { end: ['silence'] }),
  A('admitted', 2, '1954-04-13', 1, 'lead', { end: ['forgery'] }),
  A('apology', 2, '1954-04-13', 2, 'brief', { by: 'hero', if: 'rep', end: ['forgery'] }),
  A('ashore', 2, '1954-06-19', 11, 'story', { end: ['hand'] }),
  A('lights_out', 2, '1954-11-13', 1, 'lead', { art: 'island', end: ['hand'] })
]

/** What the sky was doing, so the paper agrees with the window. */
export const WEATHER = {
  '1953-06-23': 'clear', '1953-12-14': 'rain', '1953-12-15': 'fog', '1953-12-16': 'fog', '1953-12-17': 'snow', '1953-12-18': 'snow', '1953-12-19': 'cold',
  '1954-01-10': 'cold', '1954-01-15': 'cold', '1954-01-23': 'cold', '1954-02-12': 'cold',
  '1954-04-09': 'rain', '1954-04-10': 'drizzle', '1954-04-11': 'fog', '1954-04-12': 'rain', '1954-04-13': 'clear', '1954-06-19': 'clear', '1954-11-13': 'clear'
}

/** Story days on the calendar. */
const DAYS = {
  1: { mon: '1953-12-14', tue: '1953-12-15', wed: '1953-12-16', thu: '1953-12-17', fri: '1953-12-18' },
  2: { fri: '1954-04-09', sat: '1954-04-10', sun: '1954-04-11', mon: '1954-04-12' }
}
const MORNING = '05:30'
const AFTERNOON = '15:00'
export const caseOf = (s) => s.case || 1
export const today = (s) => DAYS[caseOf(s)][s.time[0]]

/** What this hero can have read by now. */
export function published (s) {
  const now = `${today(s)} ${s.time[1]}`
  return ARTICLES.filter((a) => a.case === caseOf(s) && test(s, a.if) &&
    (a.end ? a.end.includes(s.ended) : `${a.date} ${a.late ? AFTERNOON : MORNING}` <= now))
}

/** The Courier has come out every day since 1 May 1871. */
export const issueNo = (date) => Math.round((Date.parse(date) - Date.parse('1871-05-01')) / 864e5) + 1

/** Groups articles into issues, newest first; inside an issue the lead comes first, then by page. */
const RANK = { lead: 0, story: 1, brief: 2 }
export function issues (list) {
  const byDate = {}
  for (const a of list) (byDate[a.date] ??= []).push(a)
  return Object.entries(byDate).sort(([a], [b]) => (a < b ? 1 : -1)).map(([date, articles]) => ({
    date,
    late: articles.some((a) => a.late),
    articles: articles.sort((a, b) => RANK[a.size] - RANK[b.size] || (b.late ? 1 : 0) - (a.late ? 1 : 0) || a.page - b.page)
  }))
}
