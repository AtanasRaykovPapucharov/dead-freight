/**
 * What each place sounds like.
 *   air    [centre frequency, Q, volume] of the noise bed
 *   things [name, shortest pause, longest pause] in seconds, see Foley in score.js
 *   band   tempo, key (semitones from D), and who is playing: bass, brushes, vibes, horn (0 to 1, how busy)
 */
const club = { tempo: 104, key: 0, bass: 1, brushes: 1, vibes: 0.7, horn: 0.55 }
const night = { tempo: 66, key: 0, bass: 0.8, brushes: 0.6, vibes: 0.55, horn: 0.16 }
const uneasy = { tempo: 58, key: -2, bass: 0.6, brushes: 0.35, vibes: 0.4, horn: 0 }
const cold = { tempo: 48, key: -4, bass: 0, brushes: 0, vibes: 0.75, horn: 0 }
const walk = { tempo: 88, key: 3, bass: 1, brushes: 0.8, vibes: 0.45, horn: 0.1 }

export const PLACES = {
  office: { air: [1900, 0.4, 0.05], things: [['clock', 1, 1], ['siren', 40, 90]], band: night },
  courier: { air: [600, 0.5, 0.03], things: [['teletype', 3, 9], ['phone', 25, 60]], band: walk },
  morgue: { air: [120, 3, 0.05], things: [['drip', 2, 6]], band: cold },
  club: { air: [420, 0.6, 0.035], things: [['glass', 6, 16]], band: club },
  wallst: { air: [500, 0.6, 0.03], things: [['clock', 1, 1]], band: uneasy },
  un: { air: [380, 0.7, 0.045], things: [['flag', 3, 8]], band: walk },
  mansion: { air: [240, 0.8, 0.03], things: [['clock', 1, 1], ['crackle', 0.3, 1.6]], band: uneasy },
  penn: { air: [520, 0.5, 0.05], things: [['train', 18, 40], ['steps', 3, 9]], band: walk },
  police: { air: [420, 0.6, 0.035], things: [['phone', 18, 45], ['teletype', 8, 20]], band: night },
  harlem: { air: [900, 0.5, 0.03], things: [['trumpet', 14, 30]], band: { ...night, key: 5, vibes: 0.7 } },
  coney: { air: [340, 0.9, 0.07], things: [['organ', 9, 20], ['gull', 8, 20]], band: cold },
  tower: { air: [1700, 0.4, 0.035], things: [['glass', 14, 30]], band: { ...uneasy, vibes: 0.6 } },
  warehouse: { air: [150, 1.4, 0.06], things: [['drip', 2, 7], ['horn', 25, 50]], band: cold },
  bridge: { air: [300, 1.1, 0.075], things: [['horn', 16, 34]], band: cold },
  pier: { air: [260, 0.8, 0.07], things: [['horn', 14, 30], ['water', 3, 7], ['gull', 14, 34]], band: uneasy },
  idlewild: { air: [150, 0.7, 0.09], things: [['engine', 12, 26]], band: uneasy },
  diner: { air: [440, 0.6, 0.035], things: [['glass', 7, 18], ['clock', 1, 1]], band: { ...night, tempo: 72, key: 3 } },
  bar: { air: [420, 0.6, 0.035], things: [['glass', 5, 14]], band: { ...club, tempo: 78, key: -2, horn: 0.2 } },
  radio: { air: [900, 0.3, 0.018], things: [['static', 6, 14]], band: walk },
  grave: { air: [1500, 0.4, 0.045], things: [['gull', 14, 30], ['horn', 30, 60]], band: cold },
  pens: { air: [300, 0.6, 0.02], things: [['clock', 1, 1], ['pen', 4, 10]], band: { ...night, key: 2 } },
  prison: { air: [180, 1, 0.045], things: [['steps', 6, 14], ['door', 18, 40]], band: cold },
  ellis: { air: [340, 0.8, 0.055], things: [['gull', 4, 12], ['whistle', 25, 45], ['sparrow', 3, 9]], band: { ...uneasy, key: 1 } },
  loft: { air: [1600, 0.4, 0.035], things: [['pen', 3, 9], ['drip', 6, 14]], band: uneasy },
  grand: { air: [480, 0.5, 0.055], things: [['clock', 1, 1], ['train', 20, 40], ['steps', 4, 11]], band: { ...night, tempo: 60 } },
  court: { air: [360, 0.6, 0.03], things: [['pen', 5, 12], ['clock', 1, 1]], band: uneasy }
}
export const COVER = PLACES.office
