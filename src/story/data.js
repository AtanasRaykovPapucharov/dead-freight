export const SKILLS = ['fists', 'nose', 'charm', 'street', 'nerve']
export const SKILL_MAX = 6

export const TRADES = {
  pi: { fists: 3, nose: 2, charm: 1, street: 3, nerve: 2 },
  rep: { fists: 1, nose: 3, charm: 3, street: 1, nerve: 3 }
}
export const FREE_POINTS = 3

/** What the hero carries. Exactly one is chosen at the start. */
export const KEEPSAKES = ['revolver', 'camera', 'flask', 'dollar']

/** Clue id -> how much weight it carries in front of a jury. */
export const CLUES = {
  story: 0, band: 0, lungs: 1, waterline: 0, empty_hold: 1, photos: 2, twelve: 0, sister: 0,
  card: 0, payments: 2, fund: 2, telegram: 1, toast: 0, books: 2, ledger: 3, page: 1,
  order: 1, archive: 1, witness: 2, letter: 2, confession: 2, rifles: 2, suitcase: 2
}

/** Two clues that mean something together. */
export const DEDUCTIONS = {
  false_sister: ['story', 'sister'],
  dead_freight: ['waterline', 'payments'],
  murder: ['lungs', 'empty_hold'],
  long_arm: ['card', 'order'],
  white_house: ['fund', 'archive'],
  twelfth_ship: ['twelve', 'toast']
}

export const PEOPLE = ['vivian', 'ruby', 'brannigan', 'lena', 'hattie', 'gus', 'dutch', 'thorne', 'crane', 'sandor', 'haldane']

export const HP_MAX = 10
export const XP_STEP = 4
