import fs from 'fs';
import { CLASSICS_BOOKS } from '../src/data/classicsBooks.js';

// Comprehensive dictionary of simplifications for Classics books
const REPLACEMENTS = [
  // --- General vocabulary rules ---
  [/\butiliz(e|es|ed|ing|ation)\b/gi, 'use'],
  [/\bameliorat\w+/gi, 'improve'],
  [/\brationaliz(e|es|ed|ing|ation|ations)\b/gi, 'make excuses'],
  [/\bdichotom(y|ies)\b/gi, 'two opposites'],
  [/\bepistemolog\w+/gi, 'how we know what is true'],
  [/\bempirical observation\b/gi, 'real-world observation'],
  [/\bempirical\b/gi, 'real-world'],
  [/\bpanopticon\b/gi, 'a place where you are constantly watched'],
  [/\bpanoptic state\b/gi, 'all-seeing surveillance state'],
  [/\bpanoptic\b/gi, 'all-seeing'],
  [/\bconvalesc\w+/gi, 'healing'],
  [/\binexorabl\w+/gi, 'unstoppable'],
  [/\bsolips\w+/gi, 'self-absorbed'],
  [/\bbenevolen\w+/gi, 'kind and caring'],
  [/\bbourgeois\w+/gi, 'wealthy elites'],
  [/\bproletariat\b/gi, 'working class'],
  [/\bsurreptitious\w+/gi, 'sneaky'],
  [/\bvicissitude\w+/gi, 'ups and downs'],
  [/\bbludgeoned to death\b/gi, 'brutally beaten to death'],
  [/\bbludgeon\w+/gi, 'beat'],
  [/\bimplicated\b/gi, 'caught up in the blame'],
  [/\bsupercilious\b/gi, 'arrogant and snobbish'],
  [/\bhedonic treadmill\b/gi, 'endless cycle of wanting more'],
  [/\bcognitive dissonance\b/gi, 'mental tension from clashing beliefs'],
  [/\bparadigm shift\b/gi, 'completely new way of thinking'],
  [/\bpatholog\w+/gi, 'unhealthy'],
  [/\bfallac(y|ies)\b/gi, 'trap'],
  [/\bpedantic\b/gi, 'obsessed with petty rules'],
  [/\bvisceral\b/gi, 'deep gut'],
  [/\btenacious\b/gi, 'stubbornly determined'],
  [/\bostentatious\w+/gi, 'showy and flashy'],
  [/\bdisillusion\w+/gi, 'disappointed with reality'],
  [/\bexacerbat\w+/gi, 'make worse'],
  [/\bmitigat\w+/gi, 'reduce'],
  [/\bamplif(y|ies|ied|ying)\b/gi, 'boost'],
  [/\bhubris\b/gi, 'foolish pride'],
  [/\bubiquitous\b/gi, 'found everywhere'],
  [/\binherent\b/gi, 'built-in'],
  [/\binherently\b/gi, 'naturally'],
  [/\bmegalomaniacal dream\b/gi, 'arrogant obsession'],
  [/\bmegalomaniac\w+/gi, 'power-hungry'],
  [/\bcharnel pits\b/gi, 'graveyards and bone vaults'],
  [/\bretribution\b/gi, 'revenge'],
  [/\bdeprivation\b/gi, 'hardship and hunger'],
  [/\bperpetuat(e|es|ed|ing)\b/gi, 'keep going'],
  [/\bnihilism\b/gi, 'the belief that nothing matters'],
  [/\bnihilistic\b/gi, 'empty and hopeless'],
  [/\bautonomy\b/gi, 'personal freedom'],
  [/\bhedonism\b/gi, 'chasing empty pleasure'],
  [/\bhedonist(ic)?\b/gi, 'pleasure-seeking'],
  [/\bauthoritarian regimes\b/gi, 'dictatorships and oppressive governments'],
  [/\bauthoritarian\b/gi, 'controlling and oppressive'],
  [/\btotalitarian regimes?\b/gi, 'brutal dictatorships'],
  [/\btotalitarian rule\b/gi, 'iron-fisted rule'],
  [/\btotalitarian societ(y|ies)\b/gi, 'oppressive dictatorship'],
  [/\btotalitarian systems?\b/gi, 'ruthless dictatorships'],
  [/\btotalitarian\b/gi, 'all-controlling dictatorship'],
  [/\bconformity\b/gi, 'blindly following the crowd'],
  [/\butopian idealism\b/gi, 'dreaming of a perfect fairy-tale world'],
  [/\bhistorical revisionism\b/gi, 'rewriting history to fit an agenda'],
  [/\binter-subjective\b/gi, 'shared in the collective imagination'],
  [/\bexistential vacuum\b/gi, 'empty void of boredom and purposelessness'],
  [/\bexistential boredom\b/gi, 'empty boredom and purposelessness'],
  [/\bexistential\b/gi, 'deep life'],
  [/\blogotherapy\b/gi, 'Meaning-Focused Psychology'],
  [/\brealpolitik\b/gi, 'hard real-world politics'],
  [/\bmercenaries or rented allies\b/gi, 'hired soldiers or rented allies'],

  // --- Specific Book Phrasing & Titles ---

  // Crime and Punishment
  [/Reading this book helps you understand how rationalization works in your own head and why honesty with yourself is the only way to have real peace\./gi, 'Reading this book helps you see how easily our brains make up clever excuses for bad behavior, and why being honest with yourself is the only path to real peace.'],
  [/Rationalizing unfair behavior ruins trust and creates constant anxiety about being exposed\./gi, 'Making clever excuses for unfair behavior ruins trust and makes you constantly worry about getting caught.'],
  [/Catch your own rationalizations early/gi, 'Catch your own excuses early'],
  [/The heavy mental toll of thinking you are above ordinary moral rules\./gi, 'The crushing mental guilt of believing you are above ordinary moral rules.'],
  [/A penniless student murders a greedy pawnbroker to prove he is an extraordinary genius above the law\. Instead of feeling free, he is slowly driven crazy by guilt, fear, and his own conscience\./gi, 'A broke student murders a cruel moneylender to prove he is an extraordinary genius above the law. Instead of feeling powerful, he is slowly driven mad by crushing guilt, fear, and his own conscience.'],

  // The Picture of Dorian Gray
  [/Aesthetic Hedonism/gi, 'Selfish Pleasure-Seeking'],
  [/Valuing someone only for the aesthetic or emotional entertainment they provide you\./gi, 'Valuing someone only for their looks or for how entertaining they are, rather than who they are as a human being.'],

  // 1984
  [/The Technique of Doublethink: Believing Contradictions/gi, 'Doublethink: Forcing Yourself to Believe Opposite Lies'],
  [/Newspeak and Doublethink: Weaponizing the Mind/gi, 'Newspeak and Doublethink: Mind-Control Through Language'],
  [/Along with Newspeak comes 'Doublethink': the ability to hold two completely contradictory beliefs in one's mind simultaneously, and accept both of them\. The Party slogans demonstrate this: WAR IS PEACE, FREEDOM IS SLAVERY, IGNORANCE IS STRENGTH\./gi, "Along with Newspeak comes 'Doublethink': the trick of forcing yourself to believe two completely opposite things at the same time just because authority tells you to. The Party slogans are famous examples: WAR IS PEACE, FREEDOM IS SLAVERY, IGNORANCE IS STRENGTH."],
  [/The Panoptic State and the Memory Hole/gi, 'The All-Seeing State and the Memory Hole'],
  [/In Oceania, there is no private life\. Telescreens in every room broadcast constant propaganda while recording every sound and movement\. The Thought Police look for any sign of disloyalty\./gi, 'In Oceania, privacy does not exist. Two-way screens in every room blast constant propaganda while watching and recording every whisper and twitch. The Thought Police look for even the slightest hint of independent thought.'],
  [/Historical Revisionism/gi, 'Rewriting History to Control the Present'],
  [/Altering historical documents and facts to match current political goals\./gi, 'Changing old records, photos, and news stories so history always matches what the leaders want you to believe today.'],

  // Meditations
  [/The Dichotomy of Control: What is Yours and What is Not/gi, "The Two Buckets of Life: What You Control vs. What You Don't"],
  [/The Dichotomy of Control/gi, 'Focusing Only on What You Control'],
  [/The core principle is the dichotomy of control: you control your mind, not the world\./gi, 'The golden rule of Stoicism is simple: you control your own thoughts and choices, not what happens in the outside world.'],

  // The Brothers Karamazov
  [/We are all responsible for one another, and living by cold intellectual theory without love leads straight to nihilism and madness\./gi, 'We are all responsible for each other, and living by cold logic without real human love leads straight to emptiness and madness.'],
  [/When the old man is found bludgeoned to death in his bedroom, all four brothers are implicated\. Because one of them committed the act, but all of them wished for it in their hearts\./gi, 'When the cruel father is found murdered in his bedroom, all four sons share the blame. One of them actually swung the weapon, but all of them had wished he was dead.'],
  [/Asking how a benevolent universe could allow childhood illness or natural disasters\./gi, 'Asking why a loving, caring God would allow innocent children to suffer from terrible illnesses or natural disasters.'],
  [/The human tendency to surrender personal autonomy to authoritarian systems in exchange for security and easy answers\./gi, 'The human temptation to give up your freedom and let a powerful authority make all your choices in exchange for food and easy comfort.'],
  [/Cold nihilism destroys the person holding it as well as those around them\./gi, 'Believing that nothing matters and life has no meaning ends up destroying you and everyone around you.'],

  // The Prince
  [/Do not rely on mercenaries or rented allies; build your own dedicated capabilities\./gi, 'Never rely on hired soldiers or rented allies who only fight for a paycheck; build your own loyal team.'],
  [/Realpolitik: What Is vs\. What Ought to Be/gi, 'Realpolitik: Facing the World As It Is, Not As You Wish It Were'],
  [/Analyzing human behavior and power based on empirical observation rather than moral ideals\./gi, 'Judging people and power by how the world actually works in real life, rather than how you wish people would behave.'],
  [/Never rely on promises of benevolence; ensure legal structures align interests\./gi, 'Never rely on promises of goodwill; make sure contracts and mutual self-interest give people a real reason to keep their word.'],

  // Frankenstein
  [/Victor Frankenstein grows up in a privileged, loving home in Geneva\. But at university in Germany, he becomes consumed with a single megalomaniacal dream: conquering death\./gi, 'Victor Frankenstein grows up in a happy, loving home in Geneva. But at university in Germany, he becomes consumed by an arrogant obsession: conquering death and playing God.'],
  [/For nearly two years, he isolates himself from family, friends, and sunlight\. He raids slaughterhouses and charnel pits, sewing together bones and muscles to craft a gigantic human form\./gi, 'For nearly two years, he cuts himself off from family, friends, and fresh air. He collects body parts from slaughterhouses and graveyards, stitching together decaying bones and muscles to build an eight-foot-tall human body.'],
  [/Unchecked Hubris/gi, 'Blinded by Pride and Ego'],
  [/Believing kindness will overcome prejudice, he enters the cottage when only the blind father is home\. The old man listens to him with warmth\. But when the children return, they scream, attack him with a stick, and run away\. The creature weeps in agony: 'I was benevolent and good; misery made me a fiend\.'/gi, "Hoping kindness will overcome prejudice, the creature enters the cottage when only the blind father is home. The old man listens to him with warmth. But when the children return, they scream in horror, beat him with a stick, and run away. The creature cries in agony: 'I was kind and gentle; endless cruelty made me a monster.'"],
  [/Frankenstein is the ultimate cautionary tale about human hubris\./gi, 'Frankenstein is the ultimate warning about human pride—showing what happens when we chase power without stopping to think about the consequences.'],

  // Dracula
  [/Intellectual Dogmatism/gi, 'Stubborn Closed-Mindedness'],

  // The Adventures of Sherlock Holmes
  [/Irene Adler and the Fallacy of Underestimating Opponents/gi, 'Irene Adler and the Trap of Underestimating an Opponent'],

  // The Count of Monte Cristo
  [/The supreme saga of betrayal, patience, vengeance, and the limits of retribution\./gi, 'The supreme saga of betrayal, 24 years of patient planning, and the discovery that revenge never truly heals a broken heart.'],
  [/Dantès spends 14 years in prison and another 10 years meticulously planning his retribution, only to learn that vengeance cannot restore lost youth or heal broken love\./gi, 'Dantès spends 14 years trapped in a dungeon and 10 more years planning his revenge, only to discover that getting even cannot bring back lost years or mend broken love.'],
  [/The Mathematical Precision of Retribution/gi, 'Cold, Calculated Revenge'],
  [/The Limits of Retribution/gi, 'Why Revenge Never Truly Heals'],
  [/True wealth provides quiet autonomy, not just flashy luxury\./gi, 'True wealth buys quiet freedom and control of your time, not just flashy luxury.'],

  // Alice’s Adventures in Wonderland
  [/Carroll reverses this completely: every adult in Wonderland is hysterical, pedantic, irrational, and emotionally unhinged\./gi, 'Carroll flips this on its head: every single adult in Wonderland is hysterical, obsessed with silly petty rules, completely irrational, and prone to childish tantrums.'],

  // Jane Eyre
  [/Self-respect and moral integrity are non-negotiable; never sacrifice your conscience or autonomy to be loved by another person\./gi, 'Self-respect is non-negotiable: never trade away your conscience or your independence just to make someone love you.'],
  [/Relational Autonomy/gi, 'Keeping Your Own Identity in Love'],

  // Wuthering Heights
  [/It perpetuates the exact cycle of abuse that injured you in the first place\./gi, 'It keeps the painful cycle of cruelty going, hurting innocent people just like you were hurt.'],
  [/Children absorb the cruelty of their environment and perpetuate it\./gi, 'Children absorb the cruelty around them and repeat it as adults unless someone consciously chooses to break the cycle.'],

  // War and Peace
  [/an ambitious, disillusioned aristocrat searching for glory/gi, 'an ambitious young nobleman who has grown tired of shallow high society and searches for real glory'],
  [/Pierre Bezukhov spends his youth searching for the meaning of life\. He tries hedonism, philanthropy, Freemasonry, and philosophy, but nothing satisfies him\./gi, 'Pierre Bezukhov spends his youth searching for the meaning of life. He tries wild partying, charity work, secret clubs, and reading heavy philosophy, but nothing fills the empty hole in his chest.'],

  // Sapiens
  [/Inter-Subjective Trust/gi, 'Shared Trust Between Strangers'],
  [/Dogmatic certainty is the greatest enemy of human advancement\./gi, 'Being stubbornly certain that you are always right is the greatest enemy of human progress.'],

  // Man’s Search for Meaning
  [/Must-Have Classics · Existential Psychology · 22 min read/gi, 'Must-Have Classics · Finding Purpose & Resilience · 22 min read'],
  [/The Existential Vacuum: Filling the Boredom Void/gi, 'The Empty Void: Escaping Boredom and Meaninglessness'],
  [/Frankl founded Logotherapy, which teaches that the primary drive of human life is the search for meaning, not pleasure or power\./gi, 'Frankl created a revolutionary approach to psychology: he proved that what humans crave most is not quick pleasure or raw status, but a deep sense of purpose.'],
  [/Even in total deprivation, you can choose to be kind and honorable\./gi, 'Even when everything has been stripped away from you, you can still choose to be kind and keep your self-respect.'],
  [/Inner Autonomy/gi, 'Inner Freedom (No One Controls Your Mind)'],
  [/After liberation, Frankl developed Logotherapy \(from the Greek 'logos,' meaning meaning\)\. Unlike Freud, who argued humans are driven by pleasure, or Adler, who argued humans are driven by power, Frankl argued humans are driven by the 'will to meaning\.'/gi, "After surviving the camps, Frankl created 'Meaning Therapy' (Logotherapy). While other thinkers believed humans are driven purely by pleasure or social status, Frankl showed that our deepest hunger is the need for a meaningful purpose in life."],
  [/It replaces existential boredom with immediate, purposeful action\./gi, 'It replaces empty boredom and depression with immediate, purposeful action.'],
  [/Filling the existential vacuum with purposeful, compassionate action\./gi, 'Filling the empty void of boredom with purposeful, caring action.'],

  // Additional Concepts from classics
  [/The Crucible of Integrity/gi, 'The Ultimate Test of Character'],
  [/Destructive Codependency/gi, 'Losing Your Boundaries in Love'],
  [/Trauma-Fueled Vengeance/gi, 'Using Past Pain to Justify Cruelty'],
  [/Emergent Complexity/gi, 'Why Big Events Come from Small Actions'],
  [/Radical Contentment/gi, 'Finding Pure Peace in Simple Things'],
  [/The Sanctity of Ordinary Life/gi, 'The True Value of Everyday Life'],
  [/The Luxury Trap/gi, 'The Trap of Modern Comforts'],
  [/Institutionalized Humility/gi, 'Staying Humble and Open to Learning'],
  [/Tragic Optimism/gi, 'Finding Hope in the Darkest Times'],
  [/Responsibleness/gi, 'Taking Ownership of Your Life'],
  [/Transmuting Adversity/gi, 'Turning Hardship into Strength'],
  [/Calculated Audacity/gi, 'Taking a Bold, Smart Leap'],
  [/Data-First Reasoning/gi, 'Looking at Facts Before Jumping to Conclusions'],
  [/Cognitive Curation/gi, 'Protecting Your Mental Diet'],
  [/Deductive Elimination/gi, 'Solving Problems by Crossing Out What Is False'],
  [/Identity Fluidity/gi, 'Staying Grounded When Life Changes Fast'],
  [/Directional Clarity/gi, 'Knowing Where You Are Going Before You Run'],
  [/The Habitual Loop Trap/gi, "The Trap of 'We Have Always Done It This Way'"],
  [/Calling the Paper Tiger/gi, 'Standing Up to Bullies with No Real Power'],
  [/Principled Self-Defense/gi, 'Standing Up for Yourself Without Becoming Cruel'],
  [/Marriage of Equals/gi, 'A Partnership of True Equals'],
  [/Redemption Through Patience/gi, 'Healing Old Wounds with Daily Kindness'],
  [/The Infinite Perspective/gi, 'The Big Picture of Life'],
  [/The Future Anchor/gi, 'Having a Mission to Live For'],
  [/The Curated Persona/gi, 'Putting on a Show to Impress Others'],
  [/The Nostalgia Trap/gi, 'The Trap of Living in the Past'],
  [/Idealization Collapse/gi, 'The Shock When Someone Leaves Their Pedestal'],
  [/Emotional Carelessness/gi, 'Using People and Tossing Them Away'],
  [/The Betrayal of the Faithful/gi, 'Discarding Loyal Workers When They Are Worn Out'],
  [/Confirmation Bias in Relationships/gi, 'Hunting for Reasons to Dislike Someone'],
  [/The Halo Effect/gi, 'Assuming Good-Looking People Are Always Good People'],
  [/Epiphany Through Truth/gi, 'The Humbling Moment the Truth Hits You'],
  [/Noble Duty/gi, 'Helping Quietly Without Demanding Praise'],
  [/The Boasting Tax/gi, 'The Dangerous Cost of Bragging'],
  [/The Trap of Complacency/gi, 'Getting Too Comfortable in a Lazy Routine'],
  [/Strategic Understatement/gi, 'Staying Quiet Until You Are Ready to Win']
];

function simplifyString(str) {
  if (typeof str !== 'string') return str;
  let res = str;
  for (const [pattern, replacement] of REPLACEMENTS) {
    res = res.replace(pattern, replacement);
  }
  return res;
}

function simplifyObject(obj) {
  if (Array.isArray(obj)) {
    return obj.map(item => simplifyObject(item));
  } else if (obj !== null && typeof obj === 'object') {
    const newObj = {};
    for (const key of Object.keys(obj)) {
      newObj[key] = simplifyObject(obj[key]);
    }
    return newObj;
  } else if (typeof obj === 'string') {
    return simplifyString(obj);
  }
  return obj;
}

const simplifiedBooks = simplifyObject(CLASSICS_BOOKS);

const fileHeader = `/**
 * BO2K — Classics & Viral Curated Book Data Architecture
 * 
 * 22 Landmark Masterpieces with High-Clarity 15-Part Master Content:
 * - 🎭 Drama / Human Nature / Dark Classics (10 Volumes)
 * - 📚 Must-Have Classics (10 Volumes)
 * - 🔥 Viral Non-Fiction Classics (Sapiens, Man's Search for Meaning)
 *
 * Rewritten in simple, crisp, natural conversational English for maximum readability.
 */

export const CLASSICS_BOOKS = `;

const outputCode = fileHeader + JSON.stringify(simplifiedBooks, null, 2) + ';\n';

fs.writeFileSync('./src/data/classicsBooks.js', outputCode, 'utf8');
console.log('Successfully simplified all 22 classic books in src/data/classicsBooks.js!');
