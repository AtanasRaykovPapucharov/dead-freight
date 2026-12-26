export default {
  a3_car: {
    t: `A black Packard`,
    b: [
      `Wednesday night, twenty to eleven. The rain had come back as if it had forgotten something.`,
      `A black Packard was waiting at the curb with an engine that purred like a well-fed cat. The driver was holding the rear door. He had the hands of a man who could open a door without a handle.`,
      `driver> Mr. {last}. You're invited to a conversation.`,
      `me> And if I'm busy?`,
      `driver> The gentleman said to tell you that you're very dear to him. He also said exactly how much.`,
      `#heat>=4# There was a second man in the front seat, and the silk scarf around his neck was monogrammed: D. K. Dutch sent his regards. I seemed to have annoyed too many people in too few days.`,
      `#heat<4# The front seat was empty. On the back seat were a folded blanket and the morning paper. It was an invitation from people who still thought I might be reasonable.`,
      `#f.partner & t.partner>=2# Across the street, in the drugstore doorway, {pfirst} was lighting a cigarette, and he didn't smoke. So he had the license number.`
    ],
    c: [
      `Get in. They're not asking. They're just being nice about it.`,
      `Get in. For three days I've wanted to see who's sitting at the top.`,
      `Shut the door. With his hand in it.`
    ]
  },
  a3_driver: {
    t: `Changing places`,
    b: [
      `The door of a Packard is heavy and well made. It makes nearly the same sound a hand does.`,
      `When the street was quiet again the driver was sitting in back, tied up in his own belt, and I was up front in his cap.`,
      `me> Where to?`,
      `driver> The Montclair. Park Avenue. Top floor.`,
      `me> And who lives on the top floor?`,
      `driver> Mister… The next president lives there.`,
      `I turned on the wipers. Some evenings it's better to get there under your own steam, even if it's the same place.`
    ],
    c: [`Drive up Park Avenue.`]
  },
  a3_warehouse: {
    t: `Warehouse 9`,
    b: [
      `The warehouse was by the Gowanus Canal, where the city keeps the things it doesn't want to discuss. They tied me to a chair under a bare bulb. The bulb was swinging. Maybe it wanted to go home too.`,
      `#f.met_dutch# dutch> I remember you. I got a memory for faces.`,
      `#!f.met_dutch# The man in front of me was as wide as a garage door and wore a white silk scarf. Dutch Kessler, the lord of the pier. It was the first time we'd met, and neither of us cared for it.`,
      `#f.met_dutch# dutch> I gave you fog, I gave you water, I gave you a chance to beat it. And what do you do? Go knocking on the doors of decent people.`,
      `#!f.met_dutch# dutch> Since Monday all I hear is your name. You been knocking on the doors of decent people.`,
      `me> Which one was the decent one?`,
      `He hit me with the back of his hand. His ring left something like a signature.`,
      `dutch> They want you uptown, on Park Avenue. But nobody said in what condition.`,
      `The rope was ship's rope and the knot was lazy. An old hook stuck out of the post behind me. Dutch took off his scarf and folded it carefully, the way you fold something that mustn't get stained.`
    ],
    c: [
      `Talk, to slow him down, while the hook chews on the rope.`,
      `"When this blows, Dutch, who do they hang it on? The senator? The lawyer? Or the man with the hooks?"`,
      `Shut up and listen. An engine I know just went quiet outside.`
    ]
  },
  a3_escape: {
    t: `A lazy knot`,
    b: [
      `I told him the one about the two longshoremen and the bishop. It's a long one. The rope gave out just ahead of the punch line.`,
      `The bulb was within reach. I broke it. In the dark we're all the same height, and at least I knew where the door was.`,
      `Outside, the canal smelled of freedom and dead fish. In the pocket of the coat I'd grabbed by mistake I found a card: "The Montclair, top floor. Bring him by midnight."`,
      `It was half past eleven. I hate to be late when people have gone to the trouble of inviting me.`
    ],
    c: [`Go by myself, in somebody else's coat, with a split eyebrow.`]
  },
  a3_doubt: {
    t: `The man with the hooks`,
    b: [
      `Dutch stopped folding the scarf.`,
      `dutch> What did you say?`,
      `me> Think about it. Crane will hide behind his name. Thorne never signs anything. All the senator ever did was make speeches. And who touched the boy? Whose docks are they? Whose hold was it?`,
      `A drop fell from the ceiling into a bucket. Then another. You could hear the idea walk across the room looking for a place to sit down.`,
      `dutch> Thorne said I got guarantees.`,
      `me> In writing?`,
      `He looked at me for a long time. Then he took out a knife and cut the rope, none too carefully.`,
      `dutch> Take him uptown. In one piece. And not a word what we talked about.`,
      `At the door he added, more quietly, "In writing," like a man trying out a foreign word.`
    ],
    c: [`Get in the car. This time they hold the door for me.`]
  },
  a3_beaten: {
    t: `Delivered to your door`,
    b: [
      `No sale. Dutch listened for a bit, then he stopped, and after that only his hands did any talking.`,
      `At some point the bulb over me split in two, then had a family, and finally the whole family went out.`,
      `I came around in a moving car. Someone was wiping my face with a wet towel, briskly, the way you wipe a shop window before opening.`,
      `driver> Try to sit up, sir. The carpet upstairs is Persian.`
    ],
    c: [`Promise to be careful of the carpet.`]
  },
  a3_senator: {
    t: `The top floor`,
    b: [
      `The elevator opened right into the apartment. All of New York lay on the other side of the glass, wet and glittering, like something that had already been gift-wrapped.`,
      `Senator Warren Haldane stood at the window in shirtsleeves, with his cuffs rolled. He did it in photographs to look like a workingman. There was no audience here, and that was worse: maybe he really believed it. In the corner, by the umbrella stand, was Lucius Thorne.`,
      `#f.upper# I was still wearing his driver's cap. Thorne noticed it first and wrote something down.`,
      `haldane> Mr. {last}. Thank you for coming. Bourbon? My father used to say, never bargain with a man you haven't poured for.`,
      `me> Mine used to say, don't drink with people who pay the check in advance.`,
      `He laughed. He had a marvelous laugh. You could sell a widow a second plot with a laugh like that.`,
      `haldane> Do you know what I see from here? Eight million people sleeping soundly. Do you suppose it's the truth that puts them to sleep? It's somebody staying awake and doing what has to be done. Empty ships? Yes. Because elections cost money, and the alternative to me is a man who'll have you in a war by spring.`,
      `me> And the children in Porto Sale?`,
      `haldane> I think about them every night. Then I think about yours. Peace, Mr. {last}, is the most expensive cargo in the world. Somebody always pays the freight.`,
      `#f.bought & !f.returned# haldane> Besides, you've already accepted an advance. Mr. Thorne has the serial numbers. He keeps everything.`,
      `#f.returned# haldane> I hear you gave your advance to a hospital. Touching. Mr. Thorne is still looking for the column to enter it in.`,
      `haldane> I'm offering you fifty thousand, your name on a door, and a telephone I'll answer personally. In exchange for one notebook and one bad memory.`
    ],
    c: [
      `"Where do I sign?"`,
      `"The Daybreak Fund, Senator. A million a ship. Tell me about the sunrise."`,
      `"There's a copy with a man who'll open it if I don't call him by one o'clock."`,
      `Stagger against the desk, the way a beaten man staggers. There's a letter on it with his signature.`
    ]
  },
  a3_fund: {
    t: `The man under the smile`,
    b: [
      `The smile didn't go away. It just stayed there on its own.`,
      `haldane> Where did you…`,
      `thorne> Senator, I would advise you not to…`,
      `haldane> Shut up, Lucius! Twenty years I've kept my mouth shut while men like you told me what I could do! You think I'm a thief? Eleven ships get me to the White House, and the twelfth one stops a war before it starts! Two thousand rifles in the right hands, and Litoria is ours by March. Without one of our boys! You tell me that isn't mercy!`,
      `The room was very quiet. Thorne was looking at his umbrella the way you look at an exit.`,
      `me> Rifles. On a ship with a red cross on it.`,
      `Haldane put down his glass. For the first time he looked at me without thinking about how it looked.`,
      `haldane> No one will believe you.`,
      `me> I'm used to that. But I never had a quote this good before.`
    ],
    c: [`Back into the elevator. The two of them are already at it.`]
  },
  a3_bluff: {
    t: `A face with no cards`,
    b: [
      `#!f.rescued# I had nothing. No man, no arrangement, no one o'clock. I had a face people had been hitting for three days, and it had quit showing anything.`,
      `#f.rescued# There was no copy. There was only {pfirst}, watching a clock somewhere down below, with no idea what exactly he was waiting for. And there was my face, which people had been hitting for three days, and it didn't show anything anymore.`,
      `thorne> He's lying.`,
      `haldane> Are you sure?`,
      `Thorne opened his mouth and closed it again. Lawyers are only sure on retainer.`,
      `haldane> The twelfth has got to sail, Lucius. We promised it to them. If the generals don't get what they're waiting for, spring will go by without…`,
      `He stopped. I didn't blink.`,
      `me> Is your phone working, Senator? It's five to one.`,
      `They let me go. My knees didn't buckle until the elevator, somewhere between seventeen and sixteen.`
    ],
    c: [`Out onto Park Avenue. Rain never tasted so good.`]
  },
  a3_letter: {
    t: `Personal correspondence`,
    b: [
      `I leaned on the desk, coughed into my handkerchief, and when I put it away there was a sheet of paper in it too. An old pickpocket taught me that one: people watch the blood, not the hand.`,
      `haldane> Get him some water, for God's sake.`,
      `I said I'd think it over. They believed me, because all either of them had ever known were men who thought it over.`,
      `I read it under a streetlight while the ink ran in the rain.`,
      `note> "Dear Emil, the twelfth will bring you what your generals require. Litoria's vote at the UN and our friendship after the inauguration will be thanks enough. Burn this. W. H."`,
      `Emil hadn't had the chance to burn it. It hadn't been mailed.`
    ],
    c: [`Fold up the letter. I never held a sheet of paper that heavy.`]
  },
  a3_smile: {
    t: `More bourbon`,
    b: [
      `It didn't go over. Thorne didn't even get up. He nodded to the driver, and the driver reminded me where I keep my liver.`,
      `haldane> I'm not offended, Mr. {last}. I respect the attempt. But let me tell you how this ends. Tomorrow night a ship sails, an airplane takes off, and you become an anecdote.`,
      `thorne> The offer stands until one o'clock. After that we change the subject.`,
      `me> To what?`,
      `thorne> To your friends.`,
      `The elevator went down very slowly. I had time to count my friends. Unfortunately, I managed it.`
    ],
    c: [`Run for the nearest telephone.`]
  },
  a3_phone: {
    t: `Ten past one`,
    b: [
      `The telephone was ringing before I got the door unlocked. A telephone that rings at ten past one in the morning is never a wrong number.`,
      `#f.ruby & !f.ruby_safe & !f.met_dutch & !s.a3_warehouse# The voice was gravel in a bucket. Dutch Kessler, the man who ran the docks. I'd only heard bad things about him, and those in a whisper.`,
      `#f.ruby & !f.ruby_safe# dutch> {last}? There's a little bird here wants to sing for you.`,
      `#f.ruby & !f.ruby_safe# ruby> Don't come. You hear me? Don't co…`,
      `#f.ruby & !f.ruby_safe# dutch> Brooklyn Bridge, the footwalk, two o'clock. You bring the notebook. You're late, we teach her to swim.`,
      `#f.ruby & !f.ruby_safe & !c.ledger# There was only one trouble with that: I didn't have the notebook. Dutch didn't know it. I knew it very well.`,
      `#f.ruby_safe# I thought of Ruby first. Then I remembered the platform, the train, the two drawings in her suitcase. Baltimore. I let out my breath.`,
      `#!f.ruby# I was expecting a threat. Instead I heard breathing, and a ship's horn a long way off.`,
      `#f.ruby_safe# vivian> {last}? It's me. He knows I talked. Thorne knows everything, he only waits for you to get comfortable.`,
      `#!f.ruby# vivian> {last}? It's me. Thorne has decided I'm an extra line in the account.`,
      `#f.ruby_safe# vivian> The Brooklyn Bridge, the footwalk. Two o'clock. Come alone. Please. I haven't used that word in years, and I'm not sure I'm pronouncing it right.`,
      `#!f.ruby# vivian> The Brooklyn Bridge, the footwalk. Two o'clock. Come alone. Please. I haven't used that word in years, and I'm not sure I'm pronouncing it right.`,
      `#f.partner & t.partner>=4 & f.ruby & !f.ruby_safe# I dialed a number before the receiver had cooled. "From the Brooklyn side," I said. "On my way," said {pfirst}, and he didn't ask what for.`
    ],
    c: [
      `Check my pockets. I've got fifty minutes and one life, and it isn't mine.`,
      `Put my hat back on.`,
      `Put my hat back on.`
    ]
  },
  a3_ruby: {
    t: `The bridge at two o'clock`,
    b: [
      `At night the Brooklyn Bridge is a cathedral for people who don't believe. The cables climbed into the fog and stopped there. Down below, the East River was going over its names.`,
      `They were standing under the first arch. Dutch in the white scarf, two men with hooks, and Ruby between them, no coat, chin up. When she saw me she shook her head, very slightly. It wasn't fear. It was a reproach.`,
      `#!s.c1_club & !s.r2_harlem# I only knew her from something {pfirst} had told me. He'd described her exactly: a person who doesn't beg.`,
      `dutch> The notebook, {last}. Then she walks to you. Just like a wedding.`,
      `ruby> Don't give it to him. Tommy died for it.`,
      `dutch> That's just it, sweetheart. Let's not make it a habit.`,
      `#f.ally# On the way over I'd gotten Brannigan out of bed. All he said was, "When it's time, take off your hat."`,
      `The wind was playing something in the cables. She could probably have sung it better.`
    ],
    c: [
      `Give him the notebook. The copy's at General Delivery.`,
      `Give him the notebook. Tommy will understand.`,
      `Take off my hat. That's the signal for Brannigan.`,
      `"Dutch. Did you ever ask him if it was in writing?"`,
      `Toss a phone book wrapped in paper over the rail. Let him choose where to look.`,
      `Twelve steps, three men, one chance. Go.`,
      `Look past his shoulder, toward Brooklyn. Somebody else is on his way here.`
    ]
  },
  a3_trade: {
    t: `One copy too many`,
    b: [
      `Dutch leafed through the notebook, moving his lips. Then he threw it into the workmen's barrel fire by the arch, and we all watched Tommy Reese die a second time.`,
      `dutch> That's that. No hard feelings.`,
      `When Ruby got to me she was shaking. I put my trench coat around her.`,
      `ruby> You gave it to him. You really gave it to him.`,
      `me> Tommy counted carefully. I count twice.`,
      `I told her about the deaf photographer. She laughed, then she cried, then she laughed again, and after a while I couldn't tell which was which.`
    ],
    c: [`Take her off the bridge. The sky in the east is getting thin.`]
  },
  a3_trade_lost: {
    t: `A fair price`,
    b: [
      `Dutch leafed through the notebook, moving his lips. Then he threw it into the workmen's barrel fire by the arch. The pages curled up like fingers.`,
      `Eleven ships, counted by an honest man. They burned for about a minute and a half.`,
      `ruby> That was all there was left of him.`,
      `me> No. It wasn't.`,
      `She looked at me a long time. Then she put her cold hand in the pocket of my trench coat, next to mine, and we walked the rest of the bridge like that.`,
      `It wasn't smart. But for the first time in years I could look at myself in a dark window without turning away.`
    ],
    c: [`I'll worry tomorrow about what to fight with. Tonight she's alive.`]
  },
  a3_cops: {
    t: `Six men who can look in the mirror`,
    b: [
      `I took off my hat. All at once the fog around us turned out to be full of raincoats.`,
      `brannigan> Kessler! Police. The real ones. I know it's confusing.`,
      `One of the hooks made a move and was sorry right away. The other let go of his on his own, and it rang along the ironwork for a long time. Dutch looked around, judged the drop, went over the rail to the roadway below, and the fog took him in. It had always been fond of him.`,
      `Ruby was standing under the arch alone. Brannigan took off his raincoat and handed it to her without a word. Then he went off to one side and looked at the water.`,
      `brannigan> Her brother told me I had a good face. Tonight he was damn near right.`
    ],
    c: [`"Tomorrow night, Mike. The ship." He nods.`]
  },
  a3_turn: {
    t: `Guarantees in writing`,
    b: [
      `Dutch didn't move. Only his scarf did.`,
      `dutch> I asked him. Thorne. This afternoon. He says, "Of course, Mr. Kessler." And he wrote something down.`,
      `me> What did he write?`,
      `dutch> My name. I seen it upside down. My name and a date. Friday.`,
      `A tug went by below, and its horn filled the bridge. Dutch waited for it to pass, the way you wait out a prayer.`,
      `dutch> Take your bird. Tomorrow night the gate on the pier ain't gonna be locked. I'll be out sick. And you never saw me, and I never got scared.`,
      `me> You'll still answer for the boy, Dutch.`,
      `dutch> I know. But I ain't gonna answer alone.`
    ],
    c: [`Ruby walks beside me and doesn't look back.`]
  },
  a3_saved: {
    t: `Twelve steps`,
    b: [
      `It all happened at once, the way things do that you spend years telling about.`,
      `One of the hooks was looking the wrong way. I met the other one with my shoulder. Dutch pulled Ruby by the arm, and she did something nobody had planned for: she sang. One high, pure, terrible note, right in his ear. He let go of her and grabbed his head.`,
      `ruby> Run, you fool!`,
      `We ran. Something whistled and took a piece of my shoulder with it, but our steps were booming on the planks and the fog was closing door after door behind us.`,
      `At City Hall we stopped to breathe. She still had hold of my hand and was acting as if she'd forgotten about it.`
    ],
    c: [`Morning comes over from Brooklyn, reluctantly.`]
  },
  a3_dead: {
    t: `A song with no end`,
    b: [
      `I didn't make it. There are sentences longer than books, and that's one of them.`,
      `I heard a shot. I saw Ruby take one step toward me, surprised, as if she'd heard her name. Then she sat down on the planks, very carefully, so as not to soil her dress.`,
      `Dutch and his men were already running. I didn't go after them. I held her, and the fog opened just enough to show the city, all of it lit up.`,
      `#f.promise# ruby> The boy with the fish… Hang on to the picture.`,
      `#!f.promise# ruby> His drawings… on the wall. Take them down for me.`,
      `me> They'll be safe with me.`,
      `ruby> Good.`,
      `She didn't say anything else. The cables went on playing. I stayed there until somebody in a uniform came and told me I could let go of her now. He was lying.`
    ],
    c: [`Get up. There's no place left to back away to.`]
  },
  a3_viv: {
    t: `The woman on the bridge`,
    b: [
      `At night the Brooklyn Bridge is a cathedral for people who don't believe. The cables climbed into the fog and stopped there.`,
      `Vivian was standing under the first arch with a small suitcase. No veil, no makeup, a plain gray coat. She looked like a girl from Red Hook waiting for the last trolley.`,
      `vivian> Tonight at ten there's a plane to Lisbon from Idlewild. The consul will be on it with a suitcase from the Daybreak Fund. Two million. I'm supposed to go with him. Thorne thinks I'll be going only that far.`,
      `me> And after that?`,
      `vivian> After that I'll be something they counted that isn't there.`,
      `She opened the suitcase. Under a folded nightgown lay a black book and a packet of letters.`,
      `vivian> The second set of books. And Haldane's letters. That's my life insurance, {last}. I'm selling it. I just don't know for what.`
    ],
    c: [
      `"For somebody believing you. Me."`,
      `Take a step, and take her hand, not the suitcase.`,
      `"Lisbon, you said. Does it rain there?"`
    ]
  },
  a3_viv_book: {
    t: `Life insurance`,
    b: [
      `She looked at me while a tug went by underneath and its lights slid along the cables.`,
      `vivian> I've been checking other people's figures all my life. You're the first one that doesn't come out. I can't see where your profit is.`,
      `me> Neither can I. You get used to it.`,
      `She gave me the book and the letters. Her hands stayed out a moment longer, as if they didn't know what empty hands were for.`,
      `vivian> I have to get into that car tonight or they'll know. But if you're at the airport, {last}, and if you call me… I might turn around.`,
      `She started back toward Manhattan. In the middle of the bridge she stopped, took off her wedding ring, and dropped it over the rail. There wasn't any splash. It was too far down.`
    ],
    c: [`I've got a president's career in my hands. It weighs about two pounds.`]
  },
  a3_viv_gone: {
    t: `The last trolley`,
    b: [
      `She stepped back exactly as far as I'd stepped forward.`,
      `vivian> No. I'm sorry. For a moment I thought I could work this one out too.`,
      `She shut the suitcase. The locks clicked one after the other, like the last two words of a conversation.`,
      `vivian> If you see me at the airport tonight, don't call me by name. I might turn around.`,
      `The fog took her in fifteen steps. I counted them. I'd learned it from her.`
    ],
    c: [`Stand there until it's too cold for foolishness.`]
  },
  a3_viv_lisbon: {
    t: `If it rains`,
    b: [
      `vivian> The rain is warmer.`,
      `I don't remember which of us took the step. I remember that her coat was wet, that her hair smelled of the river, and that for a few minutes the city quit turning around money and turned around us.`,
      `vivian> Two million and two tickets. Nobody will look for us, {last}. They'll think we killed each other over the suitcase.`,
      `me> What about the children in Porto Sale?`,
      `She put a finger on my lips. It was ice, the same as the first night.`,
      `vivian> Don't ask me about them. Please. Not you. Just come tonight at ten. Or don't come. But don't come with the face you have on now.`
    ],
    c: [`Watch her go. I'm holding a ticket to Lisbon in another man's name.`]
  }
}
