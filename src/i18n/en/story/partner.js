export default {
  d1_meet: {
    t: 'Almost one decent man',
    b: [
      `#pi# I hadn't reached the elevator when its door opened and out stepped {pfirst} {plast}, night reporter for the Courier, with a wet hat and a pencil behind his ear. We had known each other five years. He had nearly cost me my license once, and I had nearly cost him a front page.`,
      `#rep# I hadn't reached the stairs when up them came {pfirst} {plast}, private detective and former cop, with a wet trench coat and a sandwich in the pocket. We had known each other five years. I had nearly cost him his license once, and he had nearly cost me a front page.`,
      `#pi# partner> A dock worker drowned off Red Hook. Page seventeen, five lines. Somebody wanted it to be only five. Tell me the lady with the fox who passed me downstairs didn't come about that.`,
      `#rep# partner> The lady with the fox who passed me downstairs. An hour ago she rang my door too. Didn't find me, so she came to you. Means she's in a hurry.`,
      `me> The dead man was her brother. A tally clerk. He counted something that isn't there.`,
      `#pi# partner> I know how to ask. You know how to get in where they don't open. Between us we make almost one decent man.`,
      `#rep# partner> You ask. I go in if they don't open. Between us we make almost one decent man.`,
      `He held out his hand. It was cold and wet and it stayed in the air a little longer than is comfortable.`
    ],
    c: [
      `I shake it. "Everything down the middle. Including the beatings."`,
      `I shake it. "Fine. But I say when we run."`,
      `"I work alone." "So do I," he says. "Come on, we'll be late."`
    ]
  },
  d1_send: {
    t: 'Who goes where',
    b: [
      `We split the map in two the way brothers split an inheritance: with suspicion and a pencil.`,
      `#pi# partner> Give me something with people in it. I do all right with people.`,
      `#rep# partner> Give me something with doors in it. I don't do all right with people.`,
      `me> We meet after two-thirty on Eighth Avenue. If you're late, I order for you too. If you don't show, I eat your pie.`
    ],
    c: [
      `Send {pfirst} to the morgue.`, `Send {pfirst} to the pier in Red Hook.`, `Send {pfirst} to the Blue Canary.`, `Not yet. We'll settle it later.`
    ]
  },
  d1_report: {
    t: 'Coffee for two',
    b: [
      `The diner on Eighth Avenue never closed, because the owner had lost the key. The waitress was called Dot and she knew how we took our coffee: in silence.`,
      `{pfirst} was already at the counter, in front of two cups and one slice of apple pie, cut with the precision of men who don't entirely trust each other.`,
      `#!f.sent_hub1# partner> You could have sent me somewhere. I spent two hours watching ships from the bridge. One of them looked back.`,
      `#f.ok_hub1_morgue# partner> The attendant's a good man as long as you don't talk to him while he eats. Tommy Reese drowned with dry lungs. It was on the card, and then somebody crossed it out.`,
      `#f.no_hub1_morgue# partner> A lieutenant saw me out of the morgue. Politely. With his knee.`,
      `#f.ok_hub1_pier# partner> On paper the Meridian Star is full, and she stands out of the water like a man on tiptoe. Twelve feet. And a watchman, Gus Pappas, poured me coffee I can still feel. He said if he ever goes missing, look where the summer spends its winters. His cousin runs a carousel.`,
      `#f.no_hub1_pier# partner> Three men with hooks met me at the pier. I wished them good night. They wished me one back, several times.`,
      `#f.ok_hub1_club# partner> The singer at the Canary is only Ruby Lake on the poster. Otherwise she's a Reese. Tommy had one sister. That's her. There is no other.`,
      `#f.ok_hub1_club# me> Then who's the one with the fox?`,
      `#f.no_hub1_club# partner> They threw me out of the Blue Canary on the second verse. It was a nice song.`,
      `#f.sent_hub1# I told him my half too. We laid them side by side on the counter, between the sugar and the ashtray. They didn't quite fit, but you could already tell they came from the same broken thing.`,
      `The rain ran down the glass and made a watercolor of the street.`
    ],
    c: [`I push the last of the pie over to him. "Good work."`, `We split that too. "Early start tomorrow. And watch who walks behind you."`]
  },
  d1_envelope: {
    t: 'The envelope on the desk',
    b: [
      `I woke to the smell of coffee and to silence. {pfirst} was standing by my desk with two paper cups. He wasn't looking at me. He was looking at the open envelope and the fifty hundreds sticking out of it like a tongue.`,
      `partner> The door was open. So was the envelope.`,
      `#pi# partner> I can write twenty headlines about this, {last}. I'd hate to like any of them.`,
      `#rep# partner> I left the force over an envelope like that, {last}. It wasn't mine. That's exactly why I left.`,
      `He put one of the cups down in front of me. He held on to the other, as if he hadn't decided yet whether he was staying.`
    ],
    c: [
      `I tell him the truth. "Thorne. Five thousand. I took it and it makes me sick."`,
      `"A retainer from the client. Generous wife." He nods very slowly.`,
      `I hand him the envelope. "There's a hospital in Porto Sale. Let it get where it was going, just this once."`
    ]
  },
  d2_send: {
    t: 'A fifth visit',
    b: [
      `Four visits were mine. The fifth could be his.`,
      `#pi# partner> Just don't send me to people with yachts. I start typing the word "yacht" and I can't stop.`,
      `#rep# partner> Just don't send me to a cocktail party. Last time I arrested the host.`
    ],
    c: [
      `Send {pfirst} to Continental Maritime Trust.`, `Send {pfirst} to the United Nations.`,
      [`#pi# Send {pfirst} to Brannigan. Reporters know how to wait in a corridor.`, `Send {pfirst} to Brannigan. They shared a car for four years.`],
      `Send {pfirst} to the files of his own newspaper.`, `Not yet. We'll settle it later.`
    ]
  },
  d2_report: {
    t: 'The table by the window',
    b: [
      `Wednesday night, eight o'clock. Dot had saved us the table by the window. She said that from there we looked like men with somewhere to go.`,
      `#!f.sent_hub2# partner> Two days I've walked in your footsteps, {last}. Somebody else was walking in them too. He changed his hat but not his shoes.`,
      `#f.ok_hub2_wallst# partner> They asked me to wait at the bank and forgot me in a room with an open book. Eleven payments from Washington. Three and a half million each. I copied them on my cuff.`,
      `#f.no_hub2_wallst# partner> At the bank they asked if I had an account. I said I had several to settle. They didn't laugh.`,
      `#f.ok_hub2_un# partner> The Litorian consul likes a toast. He raised one "to a loud spring" with a man who carried an umbrella indoors. An interpreter went white. I asked her what it meant. She said: a coup. Then she told me her name, Lena Markova. Thursday night she's in the booth. Bring her proof and she'll read it to sixty delegations.`,
      `#f.no_hub2_un# partner> At the United Nations they threw me out in five languages. Two of them were courteous.`,
      `#pi & f.ok_hub2_police# partner> I sat in Brannigan's corridor for three hours and read the notice board. His secretary threw out a carbon. The Reese case is closed on an order from the commissioner's office. Copy to L. Thorne, attorney.`,
      `#rep & f.ok_hub2_police# partner> Brannigan didn't tell me a thing. He just went out to buy mints and left a sheet of paper on the desk. An order from the commissioner to close it. Copy to L. Thorne, attorney. Mike always did get absent-minded when his conscience hurt.`,
      `#f.no_hub2_police# partner> Brannigan looked at me as if I were a promise he'd forgotten. Then he saw me out.`,
      `#f.ok_hub2_courier# partner> Envelope "H" in our files. A garden party in June: Haldane, Crane, the consul, and one with an umbrella, in full sunshine too. Somebody wrote on the back "Do not publish." I know the handwriting. I wish I didn't.`,
      `#f.no_hub2_courier# partner> In our files Haldane's envelope is empty. Somebody got there before me with a clean cloth. One of ours.`,
      `#f.gus_safe# partner> I hear you put the old man on the Boston bus. Twenty dollars. Smartest money anybody spent this week.`,
      `#s.g2_witness & !f.gus_safe# partner> So Gus's signature is in your pocket, and Gus is back with the horses. Alone. Tell me you thought about that.`,
      `#f.ruby_safe# partner> Ruby Lake's in Baltimore. Good. One less person to listen for at night.`,
      `#f.kissed# partner> You smell of expensive perfume, {last}. She's married to the banker who pays. Make sure you know which side of the envelope you're on.`,
      `#pi# partner> There's something else. Tommy Reese wrote to me. Three weeks ago, personally. Somebody picked the letter up before it reached my desk. He signed for it: W. P. The man who taught me to ask who's paying.`,
      `#pi# He looked at his coffee as if that had been addressed to him too. I didn't say anything. There's only one right answer to a thing like that, and it's to pick up the check.`,
      `#rep & f.walt_broke# partner> I heard about Pruitt. Want me to have a talk with him?`,
      `#rep & f.walt_broke# me> No. He's already talking to himself.`,
      `#rep & !f.walt_broke# partner> Mike Brannigan called me, first time in four years. Asked whether I was safe with you. I told him it was the other way around.`,
      `partner> Tomorrow's Thursday, {last}.`,
      `me> I know.`,
      `partner> I just wanted somebody to have said it out loud.`
    ],
    c: [`I pay for the coffee. Outside the rain is coming back.`, `I pay for the coffee. The paper has been calling for me. From the ninth floor.`, `I don't get up. "What aren't you telling me, {pfirst}?"`]
  },
  d3_rescue: {
    t: 'I didn\'t order a fire',
    b: [
      `#pi# First I heard the siren. Then a second one. Then the warehouse door flew open and in came six firemen, a hose, and {pfirst} {plast}, pointing at me with a pencil.`,
      `#pi# partner> I told them it was on fire. Then I struck a match by the drums, so I wouldn't turn out to be a liar.`,
      `#rep# First the bulb went out. Then something heavy fell, twice. When a flashlight came on, {pfirst} {plast} was standing in the middle of the warehouse, blowing on his knuckles and looking at Dutch the way you look at a door that didn't open in time.`,
      `#rep# partner> I knocked. I swear I knocked.`,
      `Dutch was no fool. He weighed up the numbers, threw his scarf over his shoulder and left by the side door with the dignity of a man who has remembered another appointment.`,
      `me> How did you find me?`,
      `partner> I followed the car. You said it yourself, everything down the middle.`,
      `In the pocket of the coat somebody handed me there was a card: "Hotel Montclair, top floor. Bring him by midnight."`,
      `partner> You're not going up there alone.`,
      `me> I have to. I'm the only one invited. If I haven't called by one o'clock, print it.`
    ],
    c: [`He nods and hands me a handkerchief for my eyebrow. "The carpet up there is probably expensive."`]
  },
  d3_bridge: {
    t: 'Two directions',
    b: [
      `Dutch had figured that I'd come. He hadn't figured that I'd come from both sides.`,
      `#pi# The flash went off on the Brooklyn side. Then another. Press flashbulbs were invented to remember faces, but from three paces, in fog, they do something better: they wipe them out. {pfirst} walked straight at them, changing bulbs, in no hurry.`,
      `#pi# partner> Smile, gentlemen. Seven columns.`,
      `#rep# {pfirst} came from the Brooklyn side, no hat, no hurry, the way he used to walk his beat. The one with the hook turned around. The second turned around to see why the first was lying down.`,
      `#rep# partner> Police. Nearly.`,
      `I was only looking at Ruby. I pulled her behind the ironwork as something whistled past and took a piece out of the railing. Dutch was left alone in the middle of the bridge, with a white scarf and no audience. He looked at one of us, then at the other. Then he went over to the lower roadway and the fog took him in.`,
      `ruby> Who's that?`,
      `me> The other half.`,
      `partner> The better-looking one.`,
      `She laughed. It wasn't a happy sound, but it was a living one, and the bridge held on to it for a while.`
    ],
    c: [`The three of us walk back shoulder to shoulder, to take up more room.`]
  },
  d3_plan: {
    t: 'Two men, three places',
    b: [
      `We spread the map over everything we had, and over what was left of a sandwich.`,
      `partner> Three things at the same time. Two of us.`,
      `me> So we miss one.`,
      `partner> So we don't miss two. Look on the bright side, {last}. Somebody has to.`,
      `#pi# He sharpened his pencil. He always did that when he was afraid.`,
      `#rep# He checked the cylinder of his revolver and put it away. He always did that when he was afraid.`
    ],
    c: [
      `{pfirst} goes to the pier. "I don't need a hero. I need a noise."`,
      `{pfirst} goes to the airport. "The consul has a list. Bring it."`,
      [`#f.hattie# {pfirst} goes to Hattie in the pressroom. "Stay by the presses until they roll."`, `{pfirst} goes to the Courier. "The city editor doesn't believe anybody. Start there."`],
      `Not yet. Let me think.`
    ]
  },

  kd1_send: {
    t: 'Down the middle again',
    b: [
      `{pfirst} {plast} finished the letter and put it back in its envelope with the backs of his fingers, as if it were catching.`,
      `#pi# partner> I wrote about Tommy, {last}. I put my name under it. If he's a liar, so am I. Give me a door.`,
      `#rep# partner> I saw Tommy once. In a morgue photograph. He had the face of a man apologizing. Give me a door.`
    ],
    c: [`Send {pfirst} to Green-Wood.`, `Send {pfirst} to the pen shop.`, [`#w.ruby# Send {pfirst} to Harlem for the real letters.`, `Send {pfirst} to Harlem, to Tommy's sister.`], `Not yet. We'll settle it later.`]
  },
  kd1_report: {
    t: 'Dot remembers',
    b: [
      `The diner on Eighth Avenue had found its key, but by now nobody remembered how to close. Dot put down two coffees and one slice of pie without asking.`,
      `#!f.sent_khub1# partner> I waited for you to send me somewhere. In the end I sent myself, to the library. Know how many people have been convicted over somebody else's handwriting? Neither do I. Nobody wrote it down.`,
      `#f.ok_khub1_grave# partner> There's a word rubbed out on the card with the violets. "Forgive." The paper has a watermark, a violet with five petals. Same as the letter. The man who wrote it brings him flowers.`,
      `#f.no_khub1_grave# partner> Nobody at Green-Wood but a man in a gray hat. He was grieving at the wrong grave and watching the right one. By the time I got close, the card was gone.`,
      `#f.ok_khub1_pens# partner> Mrs. Hayes at the pen shop smelled the letter and smiled. Only one man alive brews that ink. August Fein, an engraver. They say he was taken in "on the island."`,
      `#f.no_khub1_pens# partner> They threw me out of the pen shop for taking out a ballpoint. The woman is eighty, but she's got an arm.`,
      `#f.ok_khub1_harlem & !w.ruby_dead# partner> Ruby Lake gave me the tea tin. Thirty-one real letters. In indelible pencil, with a little bar through the sevens. She said to bring them back or not come back.`,
      `#f.ok_khub1_harlem & w.ruby_dead# partner> Ruby's landlady let me in. I took the tea tin. Thirty-one real letters. In indelible pencil, with a little bar through the sevens. The chair still creaks, {last}.`,
      `#f.no_khub1_harlem# partner> Nobody opened up in Harlem. I could hear someone standing behind the door, not talking. I didn't push it.`,
      `partner> Know what scares me? If they can write like a dead man, they can write like us.`,
      `We laughed. Then we stopped, at almost the same moment.`
    ],
    c: [`I go home. The corridor seems longer than usual.`]
  },
  kd2_send: {
    t: 'Sunday for two',
    b: [
      `#!s.k_own_burn# I showed him the letter written by me. He read it, then looked at me, then at the sheet again.`,
      `#!s.k_own_burn# partner> The R is yours.`,
      `#!s.k_own_burn# me> It's all mine. I just didn't write it.`,
      `#s.k_own_burn# I told him about the letter written by me, and how nicely it had burned. He listened to the end with his hat on.`,
      `#s.k_own_burn# me> It said I was sorry. In one sentence.`,
      `partner> I know. You've never been sorry that briefly.`,
      `That was all that was ever said on the subject of whether he believed me.`
    ],
    c: [`Send {pfirst} to Brannigan, for the visitors' book.`, `Send {pfirst} to the Courier's darkroom.`, `Send {pfirst} to the pen shop. The ink still has no father.`, `Not yet. We'll settle it later.`]
  },
  kd2_report: {
    t: 'The last coffee on Sunday',
    b: [
      `On Sundays Dot sang quietly behind the counter. She didn't know we could hear her, and we didn't tell her.`,
      `#!f.sent_khub2# partner> I went round all the places where Thorne wasn't. It's a long list. If you ever need it.`,
      `#f.ok_khub2_police# partner> Brannigan called someone he knows and wrote it all on the program from his girl's recital. Thorne has been to Ellis Island four times in six weeks, always the day before a letter turned up. They're holding an engraver there, Fein. His daughter, Mina, is with a "guardian" on Lexington. Two of Brannigan's men are watching her window.`,
      `#f.no_khub2_police# partner> Brannigan has a recital. His daughter's. I didn't stop him. He had a program in his hand and he was holding it like a summons.`,
      `#f.ok_khub2_courier# partner> Hattie blew the letter up to the size of a door. The line doesn't thin out anywhere. It isn't written, {last}. It's drawn.`,
      `#f.no_khub2_courier# partner> Hattie and I stared at the letters for an hour. In the end she said the G looked like her former father-in-law. We went home.`,
      `#f.ok_khub2_pens# partner> The ink comes from an engraver, August Fein. Mrs. Hayes knew it by the smell. She sends you her regards and a sales slip.`,
      `#f.no_khub2_pens# partner> The pen shop is closed Sundays. I stood in front of the window. The pens looked at me.`,
      `partner> Ten o'clock tomorrow I'm in the second row. If your hands start shaking, look at me. If mine are shaking too, look at the judge.`
    ],
    c: [`We raise our cups. The coffee is terrible and exactly what's needed.`]
  },
  k_clock_pair: {
    t: 'Last call',
    b: [
      `I didn't look toward the ticket windows. If I had, Thorne would have too.`,
      `#pi# voice> Attention please. Mr. Lucius Thorne, attorney, is wanted at the main clock by the New York Courier. I repeat, at the clock. We have questions about a child.`,
      `#pi# The voice came out of every loudspeaker at once and filled the biggest empty room in the world. Late travelers stopped. A hundred heads turned. {pfirst} had found the microphone they use for the trains.`,
      `#rep# voice> Your train's on track three, miss. I'll carry that case for you.`,
      `#rep# Beside Mina stood a porter in a red cap, a little tight for his head. {pfirst} picked up the case with one hand and took hers with the other, so naturally that for a second even I believed him. The gray hat Thorne kept for things that aren't said in words stepped out from behind a pillar and found that there was now a former cop between him and the child.`,
      `Thorne looked around. He was a man who only works without an audience.`,
      `mina> Are you two together?`,
      `partner> Five years. We're still not used to it.`,
      `thorne> Until tomorrow, gentlemen. There are no loudspeakers in court.`,
      `His umbrella went away across the marble, tap, tap, tap, like a clock that knows it's running late.`
    ],
    c: [`Mina takes both of us by the hand. We walk slower that way, but nobody thinks of stopping us.`]
  },

  // ---- what he signed, the quarrel, and two men under oath
  d2_ask: {
    t: `What you're not saying`,
    b: [
      `His cup stopped halfway. I know men who lie with words. {pfirst} lied with his coffee: he was stirring it, and he takes it without sugar.`,
      `partner> Nothing that would help the case.`,
      `me> I didn't ask about the case.`,
      `#pi & c.archive# I took out the picture from the garden party and turned it over. "Do not publish." Pencil, leaning left. Next to it I put the napkin where he'd written down the time to meet. Same pencil. Same lean.`,
      `#rep & c.order# I told him what the order on Reese said. I got as far as "close," and he finished the sentence for me, word for word. He'd read another one like it.`,
      `Dot stopped polishing the counter. Then she remembered she had something to do in back.`
    ],
    c: [[`#pi# "Is that your handwriting, {pfirst}?"`, `"When did you read the other one, {pfirst}?"`], `"Whatever it is, I'll be sitting at this table tomorrow too."`, `I say nothing and look at him until the coffee goes cold.`, `I get up. Everybody's entitled to one closed door.`]
  },
  d2_truth: {
    t: `What he signed`,
    b: [
      `#pi# partner> June. The first ship. I was on the pier with a photographer, the band was playing. I saw the red line, {last}. All of it, out of the water. I asked Walt Pruitt what it meant and he said, "It means you're observant. How'd you like a desk by the window?"`,
      `#pi# partner> Advertising asked for the picture not to run. I wrote it on the back. With my pencil.`,
      `#pi# me> Tommy started counting in June.`,
      `#pi# partner> If I'd run it, there'd have been nothing to count. I think about that every morning. By the window.`,
      `#rep# partner> Forty-nine. Red Hook. A tally clerk, Pete Larkin. The doctor said "drowned," then he said "with dry lungs," then a man showed up with an umbrella and an envelope. I didn't take the envelope, {last}. But I signed the report. "Accidental." Mike drove. I wrote.`,
      `#rep# partner> A month later I quit. Everybody figured it was pride. I let them figure.`,
      `#rep# me> Tommy Reese stood on the same pier.`,
      `#rep# partner> And somebody signed again. Only this time it wasn't me. It doesn't help as much as you'd think.`,
      `An empty bus went by outside, lit up like an aquarium. {pfirst} was looking at me the way you look at a judge you voted for yourself.`
    ],
    c: [`"Then we've got two witnesses and not one. Will you say it out loud, under oath?"`, `"Go home, {pfirst}. Tomorrow I need you awake, not guilty."`, `"Tommy would be alive." I leave the money for the coffee and walk out.`]
  },
  d2_silent: {
    t: `His back to the door`,
    b: [
      `partner> Leave it, {last}. It's not your story.`,
      `me> Everything this week is my story.`,
      `partner> That's just why.`,
      `He put on his hat and straightened it in the dark window longer than he needed to. Some doors aren't held shut by a lock. They're held by a man standing with his back to them.`
    ],
    c: [`I pay for both of us. Tomorrow's Thursday, and I know there's something I don't know.`]
  },
  d3_quarrel: {
    t: `Two cups, both of them his`,
    b: [
      `{pfirst} was sitting with his back to the door, which an old soldier never does unless he's stopped caring. Dot showed me the stool next to him with a look. Then with another look she warned me.`,
      `#f.broken# partner> You had it right. Tommy would be alive. Just explain to me what a man does with a sentence like that after somebody's said it to him.`,
      `#!f.broken & f.bought & !f.returned# partner> "A retainer from the client." Five thousand, in a bank band. All week I listen to people lie to me, {last}. I thought at this table, at least, I'd get a rest.`,
      `#!f.broken & !f.bought | !f.broken & f.returned# partner> All week you decide things by yourself. Who to leave, who to pick up, who to believe. I'm the last to hear, and I hear it from the waitress.`,
      `Outside the snow was coming straight down, in no hurry. The speech, the plane and the ship were a few hours off.`
    ],
    c: [`"I was wrong. I don't say it often, so listen closely."`, `I put Thorne's envelope down between the cups. "There's a hospital in Porto Sale. You send it, so I know it got there."`, `I let him be. Tonight's a one-man job anyway.`]
  },
  d3_mended: {
    t: `Half a pie`,
    b: [
      `He didn't say anything for a long time. Then he picked up the knife and cut the pie in two. One half was plainly bigger. That's the one he pushed over to me.`,
      `partner> I'm not over it, {last}. But there's work to do, and I can't keep quiet and work at the same time.`,
      `#!s.d2_truth & pi# partner> And I owe you something. That "Do not publish" on the picture from June, I wrote it. For a desk by the window. If you need a second man under oath, you've got one.`,
      `#!s.d2_truth & rep# partner> And I owe you something. In forty-nine I signed that a man with dry lungs had drowned. Red Hook. An umbrella. If you need a second man under oath, you've got one.`,
      `#s.d2_truth# partner> What I told you Wednesday, I can say out loud. Under oath, if I have to. Don't ask me twice, it might wear off.`,
      `Dot came by and put a third fork on the table without explaining who it was for.`
    ],
    c: [`We eat it standing up. Outside it's already getting dark.`]
  },
  d3_gone: {
    t: `A stool still turning`,
    b: [
      `partner> I heard you. I really did. It's just not enough.`,
      `He got up, left money for both of us and went out into the snow without his gloves. His stool turned a little longer and stopped facing me.`,
      `Dot watched him through the glass until he was around the corner.`,
      `dot> He'll be back. They always come back. The question is who I'll be saving the table for.`
    ],
    c: [`I take his gloves off the counter. Someday I'll give them to him.`]
  },
  f_pair: {
    t: `Night court`,
    b: [
      `Night court ran for as long as the city sinned, which is to say it never closed. On the benches sat two pickpockets, a Santa Claus with a bloody nose, and a woman minding a parrot in a cage.`,
      `The old magistrate didn't look up from his list. "Guilty? Three days. Next."`,
      `{pfirst} took off his hat. I'd known him five years and I'd never seen him so bareheaded.`,
      `voice> What's the charge?`,
      `partner> There isn't one. I came to charge myself. Under oath, if you don't mind.`,
      `A murmur went along the benches. Even the parrot shut up. The bailiff stopped chewing, and for the first time that night somebody looked up from the list.`
    ],
    c: [`I put the folder in front of the magistrate. "He'll tell you who kept quiet. This will tell you for how much."`, `I stand next to him. "I'm the second witness. We're both late, but we're here."`]
  },
  f_pair_ok: {
    t: `Under oath`,
    b: [
      `#pi# partner> My name is {pfirst} {plast}. In June I saw a ship sail empty, and I wrote "Do not publish" on the picture. They paid me with a desk by the window. I'm saying so before I sit down at it one more time.`,
      `#rep# partner> My name is {pfirst} {plast}. In forty-nine I signed that a man with dry lungs had drowned. They paid me with silence. I'm giving it back.`,
      `Then I talked. Eleven ships, in order, and one that was heavy. The stenographer asked me twice to repeat the figure, and both times it was the same.`,
      `The magistrate took off his glasses. For eighteen years he'd been sending people away for three days.`,
      `voice> This isn't night work, gentlemen. The grand jury sits at nine. You two will stay here, where it's warm. If anybody comes looking for you, I've been blind from birth.`,
      `They gave us one blanket and one coffee between us. Santa Claus wished us luck.`
    ],
    c: [`We split the coffee. Down the middle, as is proper.`]
  },
  f_pair_no: {
    t: `Not on the list`,
    b: [
      `voice> We try drunks here, gentlemen. For conscience, come in the morning, second floor.`,
      `The gavel came down. The next man was already getting up.`,
      `{pfirst} said it anyway, in the corridor, to a stenographer who was asleep and to the woman with the parrot. From beginning to end, with the names. She listened very closely, and when he was done she handed him a handkerchief.`,
      `partner> At least I said it, {last}. You know how long I've been practicing?`,
      `The parrot repeated just one word. It was "Reese."`
    ],
    c: [`We go out into the snow. He's walking lighter than I am.`]
  },
  a4_oath: {
    t: `The courthouse steps`,
    b: [
      `We waited on the steps until nine. The janitor shoveled the snow around us as if we were statues.`,
      `A young man with a folder under his arm came up fast, saw us, passed us, and came back.`,
      `voice> Gentlemen, the grand jury's inside. What is this about?`,
      `#pi# partner> A picture that should have run in June.`,
      `#rep# partner> A report I shouldn't have signed.`,
      `me> And twelve ships. We brought both.`,
      `He looked at my folder, then at our hands, blue with cold. He opened the door and held it.`
    ],
    c: [`We go in. {pfirst} first.`]
  },
  end_pair: {
    t: `Two witnesses`,
    b: [
      `My testimony took thirty-one pages. His fit on one. Some sentences are short because a man has been carrying them a long time.`,
      `By evening there were warrants with names I'd only seen on posters. Warren Haldane said he didn't know either of us. Then they read him the dates and he remembered the weather.`,
      `#!f.stopped# They brought the Meridian Star back on Saturday, under guard. She was sitting deep, and this time everybody knew why.`,
      `Lucius Thorne came alone and asked to see the signatures. They showed him, two of them, one under the other. He looked for a long time, like a man trying to find where the price was written.`,
      `Dutch Kessler asked for guarantees. The prosecutor wanted to know if he'd like them in writing.`,
      `#pi# The Courier fired {pfirst} for hiding the picture, and a week later took him back to write about why he'd hidden it. At his own request the piece ran on page seventeen. Five lines. All New York read it.`,
      `#rep# In Red Hook they opened an old card too. Pete Larkin, tally clerk, 1949. Now it says "homicide." {pfirst} took some violets out there, stood a while, and left with his back straight. I'd never seen him like that.`,
      `#f.ruby_saved# Ruby keeps a table for us at the Blue Canary, with three chairs. She says the third is for the tea.`,
      `#f.ruby_dead# We don't go to the Blue Canary. Once a week we walk across the bridge, keep quiet, and count the cables.`,
      `#f.ruby_safe# From Baltimore Ruby sent a drawing of two ships, one of them smiling. The other one, she writes, hasn't made up its mind.`,
      `Dot saves us the table by the window. We order two coffees and one slice of pie and cut it by eye. Nobody checks the halves anymore.`
    ],
    c: []
  },
  a4_last: {
    t: `The last door`,
    b: [
      `The newsboy handed me a copy. A flood in Queens, a tree, a smiling senator. I had everything except a place to say it.`,
      `The folder was lying on the step beside me. I'd been filling it for three days: figures, names, pictures of nothing. Snow kept falling on it and I kept wiping it off with my sleeve, as if somebody were asleep in there.`,
      `Nobody wins a case sitting on a stoop. But at twenty-five past six in the morning in New York, somebody somewhere is already making coffee and doesn't know yet that he'll have to decide something today.`,
      `One door. I didn't have the strength for more.`
    ],
    c: [`Hattie never sleeps after an edition. "Get out an extra. I've got all of it, to the last line."`, `I go up to the Courier, sit down on the city editor's desk, and don't get up until she's read to the end.`, `{pfirst} already has his hat on. "Court opens at nine. We'll wait for them on the steps."`, `The District Attorney's, next to the courthouse. There's a clerk there who comes in first and goes home last. That's the kind you talk to.`, `I put the folder away in the bottom drawer.`, `Lena. The hall sits on Friday mornings too, and it's the same microphone.`]
  },
  a4_clerk: {
    t: `The man who comes in first`,
    b: [
      `The clerk's name was Hubert, and he was warming his hands on a cup of tea. The office was still dark. Only his desk was lit, like the one window on a whole street.`,
      `voice> We open at nine. And only with a form.`,
      `me> How many folders like this have you filed, Hubert?`,
      `voice> Sixty-three thousand.`,
      `me> And how many did you read?`,
      `He looked at me, then at the folder. He took off his scarf. By twenty to nine he was at the eleventh ship, and his tea had gone cold without his touching it.`,
      `voice> I only file, mister. But sometimes I telephone the right person. And I have a cousin at the Courier, on the switchboard.`
    ],
    c: [`He dials. Three phones are already ringing at once.`]
  },
  a4_voice: {
    t: `Morning session`,
    b: [
      `On Friday mornings the hall argued about herring in the North Sea. Forty delegations had come, and half of them were reading newspapers.`,
      `Lena Markova was waiting outside the booth with a coat over her shoulders. I think she'd been standing there since last night.`,
      `lena> I was expecting you, Mr. {last}. I translated his speech word for word. It was the most accurate lie of my life.`,
      `I handed her the folder. She read the first page, then the last, then took off her coat.`,
      `lena> The herring can wait.`,
      `She sat down and switched on the microphone. One by one the delegations folded their newspapers.`
    ],
    c: [`I stand behind the glass and watch a whole hall stop breathing.`]
  }
}
