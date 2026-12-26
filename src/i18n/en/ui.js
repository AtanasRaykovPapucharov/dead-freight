export default {
  app: { title: 'Dead Freight', line: 'A hard-boiled gamebook. New York, December 1953' },
  title: {
    lead: `A ship full of nothing is riding too high in the water. The man who noticed is already in the river.`,
    continue: 'Continue', start: 'New game', endings: 'Endings', found: '{n} of {total} found',
    second: 'Second case',
    overwrite: `You have a game in progress. Starting a new one replaces the automatic save. Your own saves stay.`,
    overwriteYes: 'Start over'
  },
  common: { close: 'Close', cancel: 'Cancel', back: 'Back', settings: 'Settings' },
  hero: {
    partner: "The other one won't be staying home. {name} will be working the case with you.",
    title: 'Who are you?', trade: 'Trade', pi: 'Private detective', rep: 'Investigative reporter',
    piText: `An ex-cop with a license about to expire and fists that aren't. He knows the street and the street knows him.`,
    repText: `Night desk at the New York Courier. Keeps asking questions until somebody gets the answer wrong.`,
    name: 'Name', first: 'First name', last: 'Last name', nameHint: 'Give a last name, so they have something to yell after you.',
    skills: 'Skills', points: 'One point left to spend | {n} points left to spend', pointsDone: 'All points spent',
    keepsake: `What's in your pocket?`, begin: 'Step into the rain', needPoints: 'Spend one more point to begin. | Spend {n} more points to begin.',
    needName: 'Give a last name to begin.', less: 'Lower {skill}', more: 'Raise {skill}'
  },
  names: { pi: ['Nick', 'Dolan'], rep: ['Leo', 'Keller'], spare: ['Jack', 'Murphy'] },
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
  nav: { story: 'Story', map: 'Map', notes: 'Notebook', paper: 'Paper', hero: 'Hero', menu: 'Menu' },
  day: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
  act: { 1: 'Act one', 2: 'Act two', 3: 'Act three', 4: 'Act four' },
  play: {
    echo: 'You chose', passed: '{skill}: success', failed: '{skill}: failure', rolled: '{total} against {dc}',
    leads: 'Time for one more stop | Time for {n} more stops', leadsHint: 'Pick from the list or from the map.',
    onMap: 'Show on the map', chance: '{n}% chance', dead: 'Everything goes dark.',
    again: 'New game', retry: 'Go back to the start of the act', toTitle: 'Back to the cover', ending: 'Ending',
    caseAt: 'Your case got as far as: {level}'
  },
  change: {
    sent: '{name} is out on a lead: {place}',
    clue: 'New clue: {name}', loseClue: 'Clue lost: {name}', item: 'Taken: {name}', hp: '{n} health', luck: '{n} luck',
    heat: '{n} heat', point: 'New skill point', act: '{name}', up: '{name} trusts you more', down: '{name} trusts you less'
  },
  dice: {
    assist: 'Do it like {name}: {skill} {n} instead of {m}', assistOn: 'The way {name} would do it: {skill} {n}', assistOff: 'My own way',
    need: 'You need {n} or more on two dice', always: 'Only snake eyes can sink you', only: 'Only double six will save you',
    skill: 'Skill', gun: 'Revolver', heat: 'Heat', target: 'Difficulty', roll: 'Roll the dice', rolling: 'Rolling…',
    ok: 'Success', fail: 'Failure', next: 'Continue', luck: 'Roll again for 1 luck', leftover: '{n} left', cancel: 'Think again'
  },
  map: {
    mate: '{name} is here',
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
    partner: 'Partner', partnerPi: "Goes in where they don't open. Left the force with a clean conscience and no pension.", partnerRep: 'Asks until somebody gets the answer wrong. His pencil is sharper than his tongue, but not by much.',
    away: 'Out on a lead right now: {place}.', here: 'Waiting for you to say where.', assist: 'Once an act you can roll with his skill instead of yours.', assistUsed: "You've already used his advice in this act.",
    skills: 'Skills', points: 'You have {n} skill point | You have {n} skill points', xp: 'Experience to the next point', pocket: 'In your pocket', drink: 'Take a swallow',
    people: 'People', nobody: `You haven't met anyone worth remembering yet.`, log: 'Chronicle', logEmpty: 'Your choices will be written down here.', raise: 'Raise {skill}',
    trust: [`Doesn't trust you`, 'Wary', 'Still making up their mind', 'Trusts you', 'Would stand behind you']
  },
  settings: {
    language: 'Language', theme: 'Look', dark: 'Night', light: 'Morning', text: 'Text size', textSizes: ['Small', 'Medium', 'Large'],
    atmosphere: 'Rain, snow and fog', atmosphereText: 'Subtle three-dimensional motion behind the text.', sound: 'Sound', soundText: `Rain, footsteps, ships' horns and dice.`,
    music: 'Music', musicText: 'A small jazz trio. It plays differently in every place.', volume: 'Volume', audio: 'Sound and music',
    voice: 'Read to me', voiceText: `Every new scene is read out in your device's voice.`,
    install: 'Install the game', installText: 'It gets its own icon and works without the internet.', installButton: 'Install', installApple: `Open Safari's Share menu and choose "Add to Home Screen."`,
    update: 'There is a new version of the game.', reload: 'Reload',
    saves: 'Saves', autosave: 'The game saves itself after every choice. You can also keep separate moments here.', slot: 'Save {n}', emptySlot: 'Empty',
    save: 'Save', load: 'Load', saved: 'Saved', loaded: 'Loaded', quit: 'Back to the cover'
  },
  voice: { read: 'Read it to me', stop: 'Stop reading', none: 'This device has no English voice. You can add one in its language and speech settings.' },
  paper: {
    name: 'New York Courier', title: 'The newspaper', open: 'Read the Courier', full: 'Open full page', fresh: 'A new issue of the Courier is on the stands.',
    intro: 'Articles from the New York Courier that touch the case, by date of publication. What the hero thinks of them is in the margin.',
    none: 'Articles from the paper will show up here once you start a game.', now: 'This game', album: 'Album', count: 'Clippings collected: {n} of {total}',
    albumText: 'Clippings from all your games. What the paper prints depends on what you do.', missing: 'Missing', missingText: 'These ran in another version of the story.',
    issue: 'No. {n}', price: '5 cents', late: 'Late edition', morning: 'Morning edition', page: 'Page {n}', margin: 'Note in the margin', dates: 'Dates of publication', city: 'New York',
    by: 'By {name}', walt: 'Walt Pruitt', staff: 'a Courier reporter', desk: 'From our city desk',
    weather: { clear: 'Fair, light winds', rain: 'Rain, no change in sight', drizzle: 'Light rain', fog: 'Fog off the harbor', snow: 'Snow', cold: 'Clear and cold' }
  },
  paths: {
    title: 'The paths', see: 'See the paths', none: 'Play at least one scene and your path will show up here.',
    intro: 'Every dot is a scene. Tap one to see which.', seen: `You've seen {n} of {total} scenes in this case.`, now: 'This time', before: 'Another time', never: 'Not yet',
    turns: 'Your turnings', turnsText: 'The places where it could have gone another way.', chose: 'You chose', other: 'The rest', untried: 'never tried', tried: 'tried before', hidden: 'One more choice was hidden from you. | {n} more choices were hidden from you.',
    unknown: `You haven't gotten here yet`, chapterOf: '{act}'
  },
  level: {
    title: 'How hard should it be', story: 'Story', normal: 'Standard', hard: 'Hard case',
    storyText: 'Every check is 2 easier. For people who are here for the tale.', normalText: 'The way it was meant to be.', hardText: 'Every check is 1 harder. The city does not forgive.',
    change: 'You can change it any time in the settings.'
  },
  tips: {
    ok: 'Got it', again: 'Show the first tips again', shown: 'The tips will show up again.',
    dice: 'The two dice plus your skill have to reach the difficulty. Two sixes always work, two ones never do. If it fails, luck buys another roll.',
    hub: 'You only have time for a few places, and the rest goes cold. The percentage on the right is your chance. You can choose from the map too.',
    partner: 'Your partner can take one lead while you are on another. He rolls for himself, with his own skills, and reports to you at the end.',
    links: 'Two of your clues have something in common. Connect them in the notebook: it strengthens the case and earns experience.', linksGo: 'Open the notebook'
  },
  advice: {
    title: 'What is still missing',
    key: 'A key, number 317. Penn Station is not far.', ruby: 'Tommy must have left something with his sister. Harlem.', gus: 'Gus knows what happened on Saturday. The summer winters at Coney Island.',
    hattie: 'Nobody is holding a front page for me yet.', ally: 'Brannigan knows more than he would like to. He has not picked a side.', voice: 'Somebody at the UN translates what the consul says. I have not heard that voice.',
    walt: 'Walt has air time on Thursday, and a bad conscience.', secret: '{pfirst} is keeping something quiet. Ask him when we sit down on Wednesday.',
    quarrel: '{pfirst} and I are not speaking. Eighth Avenue is just around the corner.', pair: '{pfirst} is ready to talk under oath. Night court never closes.', thin: 'The folder is still thin. Whatever I pick tonight has to bring in some proof too.', ready: 'The folder will stand up. All it needs is a place to be opened.',
    real: 'I need real letters of Tommy\'s to compare.', tool: 'What was the letter written with? And what did Tommy write with?', who: 'I still do not know who the craftsman is. The studio on Canal Street probably does.', island: 'The man who writes is on the island. The boat leaves from the Battery.',
    deal: 'Fein confessed to me. He has not promised to say it to a judge.', escort: 'If Thorne brings somebody to a meeting, I will need a man of my own behind a newspaper. Centre Street.'
  },
  endings: {
    title: 'Endings', intro: 'Eleven ways for one week in December to end.', case1: 'Dead Freight', case2: `Another Man's Hand`, onlyRep: 'For the reporter only', hidden: `You haven't gotten here yet`,
    edition: 'First edition', assembly: 'Sixty languages', pair: 'Two witnesses', onlyPair: 'Only if your partner trusts you all the way', witness: 'The witness', harbor: 'A clean harbor', small: 'Small fry',
    lisbon: 'The Lisbon flight', florida: 'The man in Florida', war: `Somebody else's war`, river: `The river doesn't ask`, air: 'Live',
    hand: 'His own hand', price: 'The price of a signature', silence: 'Of my own free will', forgery: `Another man's hand`
  },
  endingHint: {
    air: 'The red light is on and nobody dares come in.', hand: 'A man signs his name for the first time in thirty years.', price: 'The truth wins and sends the bill.',
    silence: 'You sign with your right hand.', forgery: 'It all comes out to the penny.',
    edition: 'The truth runs seven columns wide.', assembly: 'One voice from the booth reaches the whole world.', pair: 'Two men say out loud what one of them kept quiet.', witness: 'The woman who counts decides to dictate.',
    harbor: `One ship doesn't sail.`, small: 'Half the truth, on page five.', lisbon: 'Two tickets and a suitcase.', florida: `You sign with another man's pen.`,
    war: 'Number twelve gets there on time.', river: 'Fitz reads the tag twice.'
  },
  person: {
    me: 'Me', vivian: 'Vivian Crane', ruby: 'Ruby Lake', brannigan: 'Lieutenant Brannigan', lena: 'Lena Markova', hattie: 'Hattie Sloane', gus: 'Gus Pappas',
    dutch: 'Dutch Kessler', thorne: 'Lucius Thorne', crane: 'Julian Crane', sandor: 'Consul Sandor', haldane: 'Senator Haldane', abel: 'Miss Abel',
    fitz: 'Fitz', driver: 'The driver', dot: 'Dot', voice: 'A voice', note: 'Document', walt: 'Walt Pruitt', ozzie: 'Ozzie', grey: 'Amos Gray', mina: 'Mina Fein', fein: 'August Fein', hayes: 'Mrs. Hayes', judge: 'Judge Morse'
  },
  personText: {
    vivian: 'Your client. Fox collar, dry eyes, figures a little too exact.', ruby: 'Sings at the Blue Canary. Raised her brother alone.',
    brannigan: 'Homicide. Three years to his pension, and peppermints.', lena: 'UN interpreter, born in Plovdiv. Seven languages and one principle.',
    hattie: 'City editor of the Courier. Her cigarette is never lit.', gus: `Night watchman in Red Hook. Saw what he didn't want to.`,
    dutch: 'Lord of the docks. White scarf, heavy hand.', thorne: 'Attorney. Describes the future in a quiet voice.', crane: 'A banker with a name and no backbone.',
    sandor: 'Consul of Litoria. Medals from three regimes.', haldane: 'Chairman of the relief committee. Has his eye on the White House.',
    abel: 'Twenty-six years at the bank. Brings violets on Sundays.', walt: `The Courier's star. Taught you to ask who's paying.`, ozzie: `Has run the paper's mailroom since the Crash.`,
    grey: `Publisher by inheritance. He kept his grandfather's debt.`, mina: 'Red beret, rubber boots, straight questions.', fein: 'An engraver with the cleanest hands in New York.',
    dot: 'Waitress on Eighth Avenue. Remembers how everybody takes their coffee.', hayes: 'Knows an ink by its smell.', judge: 'Threw her own brother out of her courtroom.'
  },
  place: {
    diner: 'Eighth Avenue',
    office: '44th Street', courier: 'Park Row', morgue: 'Bellevue morgue', club: 'The Blue Canary', wallst: 'Wall Street', un: 'United Nations',
    mansion: 'Fifth Avenue', penn: 'Penn Station', police: 'Centre Street', harlem: 'Harlem', coney: 'Coney Island', tower: 'Park Avenue',
    bridge: 'Brooklyn Bridge', idlewild: 'Idlewild', pier: 'Red Hook', warehouse: 'Gowanus',
    bar: 'The Last Column', radio: 'Studio Three', grave: 'Green-Wood', pens: 'Fourth Avenue', prison: 'Greenwich Village', ellis: 'Ellis Island', loft: 'Canal Street', grand: 'Grand Central', court: 'Foley Square'
  },
  placeText: {
    diner: "Dot's diner, which never closes",
    office: 'The office, two steps from Times Square', courier: 'City room of the New York Courier', morgue: 'First Avenue and 26th', club: '52nd Street, below the sidewalk',
    wallst: 'Continental Maritime Trust', un: 'First Avenue, above the East River', mansion: 'The Crane house, facing the park', penn: 'Locker 317, lower level',
    police: 'Police headquarters', harlem: `135th Street, over the shoemaker's`, coney: 'The Pappas carousel', tower: 'The Montclair, top floor',
    bridge: 'The footwalk, first arch', idlewild: 'The airport on Jamaica Bay', pier: 'Where the Meridian Star is berthed', warehouse: 'Warehouse 9, by the canal',
    bar: `The newspapermen's bar on Fulton Street`, radio: 'The station on Broadway, eleventh floor', grave: 'The cemetery above the harbor', pens: 'The pen shop between the bookstores', prison: `The women's prison`,
    ellis: 'The Great Hall on the island', loft: `A. Fein's loft`, grand: 'Under the clock with four faces', court: 'The courthouse'
  },
  borough: { manhattan: 'Manhattan', brooklyn: 'Brooklyn', queens: 'Queens', bronx: 'The Bronx', staten: 'Staten Island', jersey: 'New Jersey', hudson: 'Hudson River', east: 'East River', bay: 'Upper Bay' },
  clue: {
    oath: ['Two under oath', 'You and your partner said all of it out loud and signed. Including the part he had kept quiet.'],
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
    confession: [`Haldane's words`, 'The senator himself admitted to the empty ships, and said why.'],
    rifles: ['Two thousand rifles', 'Under the grain, under the red cross. "Gift of the American People."'],
    suitcase: [`The consul's suitcase`, 'Cash, serial numbers and a list of names from the Daybreak Fund.'],
    maillog: ['The receiving log', 'On November 24 Tommy Reese wrote to you personally. The letter was signed for by "W. P."'],
    tommy_letter: [`Tommy's letter`, `"I have been counting something that isn't there." He waited three Thursdays for you at the Blue Canary.`],
    mortgage: [`The paper's mortgage`, `Since Monday the Courier's presses have been in the hands of a fund.`],
    deadhand: [`The dead man's letter`, 'Tommy Reese confesses that he lied. It is dated four months after his death.'],
    pencil: ['Pencil, not ink', 'Tommy wrote only in indelible pencil. The letters were written with a pen.'],
    cardboard: ['A violet watermark', 'The card on the grave is the same handmade stock as the forged letter. One word has been rubbed out on it: "Forgive."'],
    mina: ['The girl with the violets', 'Mina Fein brings Tommy flowers because her father "writes him" at night.'],
    ink: ['Ink with a violet in it', 'The recipe belongs to one man only: the engraver August Fein.'],
    specimen: ['Thirty-one letters', `Tommy's real handwriting: pencil, barred sevens and a great many apologies.`],
    numbers: ['The total', 'Tommy never added. Whoever wrote the letter was solving a problem.'],
    grammar: ['Foreign syntax', 'The sentence was thought in another language. Vienna or Prague, before the war.'],
    mark: ['A violet for a dot', 'In the last line of every letter the craftsman hid a flower with five petals.'],
    horn: ['Two shorts and a long', `Behind Thorne's voice was the government launch to Ellis Island.`],
    drafts: ['Eleven tries', 'Drafts of your signature. On the back: "Please notice."'],
    fein: [`August Fein's words`, 'He wrote all five letters. Thorne is holding his daughter.'],
    visitors: [`The visitors' book`, 'Thorne was on the island four times, always the day before a new letter turned up.'],
    enlarged: ['Eight times life size', 'Blown up, you can see the writing was drawn: the line never thins.'],
    lefthand: ['A left-handed signature', `Thorne will carry into court a confession that isn't in your hand.`]
  },
  deduction: {
    false_sister: ['The false sister', 'Tommy had one sister, and she sings. So Vivian lied in her very first sentence.'],
    dead_freight: ['Dead freight', 'They get paid for full ships and sail empty ones. The difference is thirty-nine million dollars.'],
    murder: ['He died dry', 'Blood in the hold, dry lungs. Tommy was killed aboard. The harbor was just a drawer.'],
    long_arm: ['The long arm', `The bank's lawyer gets carbons of police orders. He has the law on subscription.`],
    white_house: ['Road to the White House', `Empty ships fill Haldane's campaign chest. The picture has them all at one table.`],
    twelfth_ship: ['The loud spring', 'The twelfth ship is carrying arms for a coup under a red cross.'],
    bought_ink: ['Whose ink it is', `The Daybreak Fund doesn't only buy posters. It bought the presses that could expose it.`],
    two_hands: ['Two hands', `Tommy's pencil and the forger's pen. The handwriting is the same. The habits aren't.`],
    one_bottle: ['One inkwell', 'The ink in the letters was cooked in the loft where he practiced your signature too.'],
    the_island: ['The man on the island', `The boat behind the voice and the name in the book lead to one place. That's where they keep the one who writes.`],
    violets: ['The violets', 'The flower on the grave and the flower in the dot are by one hand. He is sorry, and he is asking to be caught.']
  }
}
