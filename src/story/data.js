export const SKILLS = ['fists', 'nose', 'charm', 'street', 'nerve']
export const SKILL_MAX = 6

export const TRADES = {
  pi: { fists: 3, nose: 2, charm: 1, street: 3, nerve: 2 },
  rep: { fists: 1, nose: 3, charm: 3, street: 1, nerve: 3 }
}
export const FREE_POINTS = 3

/** The hero who was not picked works the case as a partner. Keyed by his own trade. */
export const PARTNERS = {
  pi: { fists: 4, nose: 2, charm: 1, street: 4, nerve: 3 },
  rep: { fists: 1, nose: 4, charm: 4, street: 1, nerve: 4 }
}
export const partnerTrade = (s) => (s.trade === 'pi' ? 'rep' : 'pi')

/** How hard the dice are: added to every difficulty. */
export const LEVELS = { story: -2, normal: 0, hard: 1 }

/** What the hero carries. Exactly one is chosen at the start. */
export const KEEPSAKES = ['revolver', 'camera', 'flask', 'dollar']

/** Clue id -> how much weight it carries in front of a jury. */
export const CLUES = {
  story: 0, band: 0, lungs: 1, waterline: 0, empty_hold: 1, photos: 2, twelve: 0, sister: 0,
  card: 0, payments: 2, fund: 2, telegram: 1, toast: 0, books: 2, ledger: 3, page: 1,
  order: 1, archive: 1, witness: 2, letter: 2, confession: 2, rifles: 2, suitcase: 2,
  oath: 3,
  // the reporter's own
  maillog: 1, tommy_letter: 2, mortgage: 1,
  // the second case
  deadhand: 0, pencil: 1, cardboard: 1, mina: 1, ink: 1, specimen: 2, numbers: 1, grammar: 1, mark: 2, horn: 0,
  drafts: 2, fein: 3, visitors: 1, enlarged: 2, lefthand: 2
}

/** Two clues that mean something together. */
export const DEDUCTIONS = {
  false_sister: ['story', 'sister'],
  dead_freight: ['waterline', 'payments'],
  murder: ['lungs', 'empty_hold'],
  long_arm: ['card', 'order'],
  white_house: ['fund', 'archive'],
  twelfth_ship: ['twelve', 'toast'],
  bought_ink: ['mortgage', 'fund'],
  two_hands: ['pencil', 'specimen'],
  one_bottle: ['ink', 'drafts'],
  the_island: ['horn', 'visitors'],
  violets: ['mark', 'mina']
}

/** Which links can be found in a given game. */
const SECOND = ['two_hands', 'one_bottle', 'the_island', 'violets']
export const deductionsFor = (s) => Object.keys(DEDUCTIONS).filter((id) =>
  s.case === 2 ? SECOND.includes(id) : !SECOND.includes(id) && (id !== 'bought_ink' || s.trade === 'rep'))

export const PEOPLE = ['vivian', 'ruby', 'brannigan', 'lena', 'hattie', 'dot', 'gus', 'dutch', 'thorne', 'crane', 'sandor', 'haldane', 'walt', 'ozzie', 'grey', 'abel', 'mina', 'fein', 'hayes', 'judge']

export const HP_MAX = 10
export const XP_STEP = 4
