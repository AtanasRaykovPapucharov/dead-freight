export default {
  app: { title: 'Dead Freight', line: 'A hard-boiled gamebook. New York, December 1953' },
  title: {
    lead: `A ship full of nothing is riding too high in the water. The man who noticed is already in the river.`,
    continue: 'Continue', start: 'New game', endings: 'Endings', found: '{n} of {total} found',
    overwrite: `You have a game in progress. Starting a new one replaces the automatic save. Your own saves stay.`,
    overwriteYes: 'Start over'
  },
  common: { close: 'Close', cancel: 'Cancel', back: 'Back', settings: 'Settings' },
  hero: {
    title: 'Who are you?', trade: 'Trade', pi: 'Private detective', rep: 'Investigative reporter',
    piText: `An ex-cop with a license about to expire and fists that aren't. He knows the street and the street knows him.`,
    repText: `Night desk at the New York Courier. Keeps asking questions until somebody gets the answer wrong.`,
    name: 'Name', first: 'First name', last: 'Last name', nameHint: 'Give a last name, so they have something to yell after you.',
    skills: 'Skills', points: 'One point left to spend | {n} points left to spend', pointsDone: 'All points spent',
    keepsake: `What's in your pocket?`, begin: 'Step into the rain', needPoints: 'Spend one more point to begin. | Spend {n} more points to begin.',
    needName: 'Give a last name to begin.', less: 'Lower {skill}', more: 'Raise {skill}'
  },
  names: { pi: ['Nick', 'Dolan'], rep: ['Sam', 'Keller'] },
  skill: { fists: 'Fists', nose: 'Nose', charm: 'Charm', street: 'Street', nerve: 'Nerve' },
  skillText: {
    fists: 'Fights, fences, and arguments without words.',
    nose: 'You notice what other people arranged for you not to.',
    charm: 'People tell you things and regret it later.',
    street: 'Locks, shadows, back doors and the right lies.',
    nerve: `You don't blink first. Bluffs, pressure, guns pointed your way.`
  },
  item: { revolver: '.38 revolver', camera: 'Press camera', flask: 'Hip flask', dollar: 'Silver dollar', locker_key: 'Key to locker 317' },
  itemText: {
    revolver: '+2 on Fists checks where it comes down to weapons.',
    camera: 'Opens new choices: pictures that count as evidence.',
    flask: 'Two swallows. Each one restores 4 health.',
    dollar: `Your father's. You start with 5 luck instead of 3.`,
    locker_key: 'Brass, number 317, Pennsylvania Station.'
  },
  stat: {
    hp: 'Health', luck: 'Luck', money: 'Money', heat: 'Heat',
    hpText: 'At zero they find you in the river.', luckText: 'One luck buys another roll.', moneyText: 'Bribes, copies, tickets.',
    heatText: 'How closely you are being watched. From 3 up, Charm and Street get harder.'
  },
  nav: { story: 'Story', map: 'Map', notes: 'Notebook', hero: 'Hero', menu: 'Menu' },
  day: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday' },
  act: { 1: 'Act one', 2: 'Act two', 3: 'Act three', 4: 'Act four' },
  play: {
    echo: 'You chose', passed: '{skill}: success', failed: '{skill}: failure', rolled: '{total} against {dc}',
    leads: 'Time for one more stop | Time for {n} more stops', leadsHint: 'Pick from the list or from the map.',
    onMap: 'Show on the map', chance: '{n}% chance', dead: 'Everything goes dark.',
    again: 'New game', retry: 'Go back to the start of the act', toTitle: 'Back to the cover', ending: 'Ending',
    caseAt: 'Your case got as far as: {level}'
  },
  change: {
    clue: 'New clue: {name}', loseClue: 'Clue lost: {name}', item: 'Taken: {name}', money: '{n} dollars', hp: '{n} health', luck: '{n} luck',
    heat: '{n} heat', point: 'New skill point', act: '{name}', up: '{name} trusts you more', down: '{name} trusts you less'
  },
  dice: {
    need: 'You need {n} or more on two dice', always: 'Only snake eyes can sink you', only: 'Only double six will save you',
    skill: 'Skill', gun: 'Revolver', heat: 'Heat', target: 'Difficulty', roll: 'Roll the dice', rolling: 'Rolling…',
    ok: 'Success', fail: 'Failure', next: 'Continue', luck: 'Roll again for 1 luck', leftover: '{n} left', cancel: 'Think again'
  },
  map: {
    here: 'You are here', go: 'Go there', center: 'Find me', zoomIn: 'Zoom in', zoomOut: 'Zoom out', visited: `You've been here`, label: 'Map of New York',
    lead: 'Lead', trail: 'Your trail'
  },
  notes: {
    strength: 'Strength of the case', levels: ['Rumor', 'Suspicion', 'A case', 'A conviction'],
    empty: 'No clues yet. They show up here when you find something.',
    connect: 'Connect two clues', connectHint: 'Pick two that contradict or complete each other. The right link earns experience and strengthens the case.',
    one: 'Pick one more.', ready: 'Connect them', miss: 'No link between those two. Not yet, anyway.', known: `You've already made that link.`,
    clues: 'Clues', theories: 'Conclusions', weight: 'Evidence', remaining: 'One more link is waiting to be found. | {n} more links are waiting to be found.', allFound: 'You found every link.'
  },
  profile: {
    skills: 'Skills', points: 'You have {n} skill point | You have {n} skill points', xp: 'Experience to the next point', pocket: 'In your pocket', drink: 'Take a swallow',
    people: 'People', nobody: `You haven't met anyone worth remembering yet.`, log: 'Chronicle', logEmpty: 'Your choices will be written down here.', raise: 'Raise {skill}',
    trust: [`Doesn't trust you`, 'Wary', 'Still making up their mind', 'Trusts you', 'Would stand behind you']
  },
  settings: {
    language: 'Language', theme: 'Look', dark: 'Night', light: 'Morning', text: 'Text size', textSizes: ['Small', 'Medium', 'Large'],
    atmosphere: 'Rain, snow and fog', atmosphereText: 'Subtle three-dimensional motion behind the text.', sound: 'Sound', soundText: 'Rain, wind and dice.',
    saves: 'Saves', autosave: 'The game saves itself after every choice. You can also keep separate moments here.', slot: 'Save {n}', emptySlot: 'Empty',
    save: 'Save', load: 'Load', saved: 'Saved', loaded: 'Loaded', quit: 'Back to the cover'
  },
  endings: {
    title: 'Endings', intro: 'Nine ways for one week in December to end.', hidden: `You haven't gotten here yet`,
    edition: 'First edition', assembly: 'Sixty languages', witness: 'The witness', harbor: 'A clean harbor', small: 'Small fry',
    lisbon: 'The Lisbon flight', florida: 'The man in Florida', war: `Somebody else's war`, river: `The river doesn't ask`
  },
  endingHint: {
    edition: 'The truth runs seven columns wide.', assembly: 'One voice from the booth reaches the whole world.', witness: 'The woman who counts decides to dictate.',
    harbor: `One ship doesn't sail.`, small: 'Half the truth, on page five.', lisbon: 'Two tickets and a suitcase.', florida: `You sign with another man's pen.`,
    war: 'Number twelve gets there on time.', river: 'Fitz reads the tag twice.'
  },
  person: {
    me: 'Me', vivian: 'Vivian Crane', ruby: 'Ruby Lake', brannigan: 'Lieutenant Brannigan', lena: 'Lena Markova', hattie: 'Hattie Sloane', gus: 'Gus Pappas',
    dutch: 'Dutch Kessler', thorne: 'Lucius Thorne', crane: 'Julian Crane', sandor: 'Consul Sandor', haldane: 'Senator Haldane', abel: 'Miss Abel',
    fitz: 'Fitz', driver: 'The driver', voice: 'A voice', note: 'Document'
  },
  personText: {
    vivian: 'Your client. Fox collar, dry eyes, figures a little too exact.', ruby: 'Sings at the Blue Canary. Raised her brother alone.',
    brannigan: 'Homicide. Three years to his pension, and peppermints.', lena: 'UN interpreter, born in Plovdiv. Seven languages and one principle.',
    hattie: 'City editor of the Courier. Her cigarette is never lit.', gus: `Night watchman in Red Hook. Saw what he didn't want to.`,
    dutch: 'Lord of the docks. White scarf, heavy hand.', thorne: 'Attorney. Describes the future in a quiet voice.', crane: 'A banker with a name and no backbone.',
    sandor: 'Consul of Litoria. Medals from three regimes.', haldane: 'Chairman of the relief committee. Has his eye on the White House.'
  },
  place: {
    office: '44th Street', courier: 'Park Row', morgue: 'Bellevue morgue', club: 'The Blue Canary', wallst: 'Wall Street', un: 'United Nations',
    mansion: 'Fifth Avenue', penn: 'Penn Station', police: 'Centre Street', harlem: 'Harlem', coney: 'Coney Island', tower: 'Park Avenue',
    bridge: 'Brooklyn Bridge', idlewild: 'Idlewild', pier: 'Red Hook', warehouse: 'Gowanus'
  },
  placeText: {
    office: 'The office, two steps from Times Square', courier: 'City room of the New York Courier', morgue: 'First Avenue and 26th', club: '52nd Street, below the sidewalk',
    wallst: 'Continental Maritime Trust', un: 'First Avenue, above the East River', mansion: 'The Crane house, facing the park', penn: 'Locker 317, lower level',
    police: 'Police headquarters', harlem: `135th Street, over the shoemaker's`, coney: 'The Pappas carousel', tower: 'The Montclair, top floor',
    bridge: 'The footwalk, first arch', idlewild: 'The airport on Jamaica Bay', pier: 'Where the Meridian Star is berthed', warehouse: 'Warehouse 9, by the canal'
  },
  borough: { manhattan: 'Manhattan', brooklyn: 'Brooklyn', queens: 'Queens', bronx: 'The Bronx', staten: 'Staten Island', jersey: 'New Jersey', hudson: 'Hudson River', east: 'East River', bay: 'Upper Bay' },
  clue: {
    story: [`Vivian's story`, 'She says Tommy Reese was her brother. She wants the killer and the notebook. Mostly the notebook.'],
    band: ['The bank band', `Her cash is wrapped in a Continental Maritime Trust band. Those don't walk out of the vault by themselves.`],
    lungs: ['Dry lungs', 'Tommy "drowned" with no water in his lungs. He was killed somewhere else and put in the harbor.'],
    waterline: ['A ship riding high', 'On paper the Meridian Star is full. Her waterline stands twelve feet clear of the water.'],
    empty_hold: ['Sand in the crates', 'The hold is empty. The crates marked PENICILLIN hold sand. There is blood and fair hair on the ladder.'],
    photos: ['The pictures', 'The hold in plain light: what was supposed to be there, and what is.'],
    twelve: ['The twelfth voyage', 'The next ship will be heavy. Nobody is to open its crates.'],
    sister: ['The only sister', `Ruby Lake is Tommy's sister. There were two of them. There isn't another.`],
    card: [`Thorne's card`, 'Lucius Thorne is counsel to Continental Maritime Trust.'],
    payments: ['Eleven payments', 'Washington paid for eleven full cargoes. Three and a half million each.'],
    fund: ['The Daybreak Fund', `A million from every ship goes to the fund that pays for Senator Haldane's campaign.`],
    telegram: ['Telegram from Porto Sale', 'Two hundred and fourteen children. Not one crate of medicine since June. "Where are the ships."'],
    toast: [`The consul's toast`, '"To a loud spring." In Litorian dialect that means a coup.'],
    books: ['The second set of books', 'Vivian Crane keeps the true accounts of the scheme, in a slanted, confident hand.'],
    ledger: ['The black notebook', `Eleven empty voyages as Tommy saw them. And a line about the twelfth: "Heavy."`],
    page: ['The torn page', `One line of Tommy's notebook. "No. 11. Empty."`],
    order: ['The order', `"Close at once." From the commissioner's office, with a carbon to Thorne.`],
    archive: ['Picture from the files', 'Haldane, Crane, the consul, and a man with an umbrella on a sunny day. It never ran.'],
    witness: [`Gus's statement`, 'Dutch struck the blow and Thorne looked on. With an umbrella, in the hold.'],
    letter: [`The senator's letter`, '"The twelfth will bring you what your generals require. W. H."'],
    confession: [`Haldane's words`, 'The senator himself said what is in the twelfth ship, and why.'],
    rifles: ['Two thousand rifles', 'Under the grain, under the red cross. "Gift of the American People."'],
    suitcase: [`The consul's suitcase`, 'Cash, serial numbers and a list of names from the Daybreak Fund.']
  },
  deduction: {
    false_sister: ['The false sister', 'Tommy had one sister, and she sings. So Vivian lied in her very first sentence.'],
    dead_freight: ['Dead freight', 'They get paid for full ships and sail empty ones. The difference is thirty-nine million dollars.'],
    murder: ['He died dry', 'Blood in the hold, dry lungs. Tommy was killed aboard. The harbor was just a drawer.'],
    long_arm: ['The long arm', `The bank's lawyer gets carbons of police orders. He has the law on subscription.`],
    white_house: ['Road to the White House', `Empty ships fill Haldane's campaign chest. The picture has them all at one table.`],
    twelfth_ship: ['The loud spring', 'The twelfth ship is carrying arms for a coup under a red cross.']
  }
}
