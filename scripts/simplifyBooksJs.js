import fs from 'fs';

// Read existing books.js
const originalCode = fs.readFileSync('./src/data/books.js', 'utf8');

// The file has imports & constants up to "const MINDSET_BOOKS = ["
const splitStart = originalCode.indexOf('const MINDSET_BOOKS = [');
const splitEnd = originalCode.indexOf('// Aggregate all curated books into lookup map');

if (splitStart === -1 || splitEnd === -1) {
  console.error('Could not find split boundaries in books.js');
  process.exit(1);
}

const header = originalCode.slice(0, splitStart);
const mindsetBooksJsonText = originalCode.slice(splitStart + 'const MINDSET_BOOKS = '.length, splitEnd).trim().replace(/;$/, '');
const footer = originalCode.slice(splitEnd);

const mindsetBooks = JSON.parse(mindsetBooksJsonText);
console.log('Parsed mindsetBooks count:', mindsetBooks.length);

const REPLACEMENTS = [
  // General hard words
  [/\butiliz(e|es|ed|ing|ation)\b/gi, 'use'],
  [/\bameliorat\w+/gi, 'improve'],
  [/\brationaliz(e|es|ed|ing|ation|ations)\b/gi, 'make excuses'],
  [/\bdichotom(y|ies)\b/gi, 'two opposites'],
  [/\bepistemolog\w+/gi, 'how we know what is true'],
  [/\bempirical\b/gi, 'real-world'],
  [/\binexorabl\w+/gi, 'unstoppable'],
  [/\bsolips\w+/gi, 'self-absorbed'],
  [/\bbenevolen\w+/gi, 'kind and caring'],
  [/\bbourgeois\w+/gi, 'rich elites'],
  [/\bproletariat\b/gi, 'working people'],
  [/\bsurreptitious\w+/gi, 'sneaky'],
  [/\bvicissitude\w+/gi, 'ups and downs'],
  [/\bsupercilious\b/gi, 'arrogant and snobbish'],
  [/\bhedonic treadmill\b/gi, 'endless cycle of wanting more'],
  [/\bcognitive dissonance\b/gi, 'mental tension from clashing beliefs'],
  [/\bparadigm shift\b/gi, 'totally new way of thinking'],
  [/\bpatholog\w+/gi, 'unhealthy'],
  [/\bfallac\w+/gi, 'false belief'],
  [/\bpedantic\b/gi, 'fussy about tiny rules'],
  [/\bvisceral\b/gi, 'deep gut'],
  [/\btenacious\b/gi, 'stubbornly determined'],
  [/\bostentatious\w+/gi, 'showy and flashy'],
  [/\bdisillusion\w+/gi, 'disappointed with reality'],
  [/\bexacerbat\w+/gi, 'make worse'],
  [/\bmitigat\w+/gi, 'reduce'],
  [/\bamplif(y|ies|ied|ying)\b/gi, 'boost'],
  [/\bhubris\b/gi, 'foolish pride'],
  [/\binherent\b/gi, 'built-in'],
  [/\binherently\b/gi, 'naturally'],

  // Specific phrases in Mindset/Psychology books
  [/The dual-process model of cognition: automatic intuition vs\. deliberate analysis\./gi, "Your brain's two gears: fast automatic gut reactions vs. slow, careful thinking."],
  [/System 1 generates intuitive impressions; System 2 must be actively summoned to verify them\./gi, "Your gut makes instant guesses; you have to push yourself to double-check them with real facts."],
  [/The cognitive habit of making confident judgments based solely on readily visible information\./gi, "Jumping to quick conclusions using only what is right in front of you, without asking what facts are missing."],
  [/The psychological phenomenon where losses loom roughly twice as large as equivalent gains\./gi, "The painful fact that losing something hurts twice as much as gaining the same thing feels good."],
  [/It makes people either hyper-risk-averse or dangerously reckless when trying to break even\./gi, "It makes people either too terrified to take smart risks, or crazy reckless when trying to get their money back."],
  [/Look at future prospects, not past expenditures\./gi, "Focus on what will happen next, not on money you already lost."],
  [/statistically indistinguishable from rolling dice/gi, "no better than flipping a coin or rolling dice"],
  [/Complex stories masquerade as skill\./gi, "Good stories trick us into seeing skill where there is mostly just luck."],
  [/Stephen R\. Covey presents a holistic, integrated, principle-centered approach for solving personal and professional problems and achieving true effectiveness\./gi, "Stephen Covey shares a clear, honest framework for solving everyday problems, building strong character, and achieving real success."],
  [/Real effectiveness comes from inside-out character alignment, moving from dependent blaming to independent responsibility and collaborative teamwork\./gi, "True success starts inside you: stop blaming other people, take full ownership of your choices, and learn how to work well with others."],
  [/Between stimulus and response, you have the freedom to choose your reaction\./gi, "No matter what happens around you, you always have the power to choose how you respond."],
  [/interdependence\. Working collaboratively with others creates exponential leverage\./gi, "working smoothly with other people to get much bigger things done together."],
  [/filter everything through their own autobiography, and prepare their rebuttal/gi, "think only about themselves and get ready to argue back"],
  [/Diagnose before you prescribe\./gi, "Understand the real problem before trying to give advice."],
  [/Daniel Goleman argues that our view of human intelligence is far too narrow, proving that emotional intelligence \(EQ\) is the true decider of success, relationships, and health\./gi, "Daniel Goleman proves that being book-smart is only part of the story—knowing how to manage your feelings and connect with people (EQ) matters much more."],
  [/The amygdala acts as an emotional tripwire, reacting milliseconds before your logical brain can think\./gi, "Your brain has an emergency tripwire that triggers anger or fear before your logical brain even has time to think."],
  [/An immediate, intense emotional reaction that bypasses logical reasoning before the cortex has time to analyze the facts\./gi, "A sudden wave of anger or panic that takes over your brain before your logical mind can step in."],
  [/The ability to resist a short-term pleasure in order to secure a much larger long-term reward\./gi, "Saying no to a quick treat right now so you can get something much better later."],
  [/cuts through the noise of relentless toxic positivity to argue that improving our lives hinges not on trying to make everything wonderful, but on learning how to stomach suffering better\./gi, "cuts through fake, forced positivity to show that a good life isn't about pretending everything is perfect—it's about learning how to handle everyday problems with courage and honesty."],
  [/The desire for more positive experience is itself a negative experience; the acceptance of one's negative experience is itself a positive experience\./gi, "The more you desperately chase feeling good all the time, the more unhappy you feel. But when you accept your struggles, you immediately feel lighter and more at peace."],
  [/Alan Watts' philosophical idea: the harder you desperately pursue feeling good, the less satisfied you feel, because the pursuit reinforces what you lack\./gi, "A simple rule from philosopher Alan Watts: the harder you chase feeling good, the more miserable you feel, because chasing it just reminds you of what you don't have."],
  [/Accepting your struggles and flaws paradoxically frees you from anxiety\./gi, "When you accept your flaws and struggles, your anxiety naturally melts away."],
  [/Recognizing that every path in life comes with inevitable hardships; the secret is picking the problems you enjoy solving\./gi, "Understanding that every career and goal comes with tough days; the secret is picking the hard work you actually enjoy doing."],
  [/Malcolm Gladwell takes us on an intellectual journey through the world of 'outliers'—the best, brightest, and most successful—asking what makes high-achievers different\./gi, "Malcolm Gladwell explores the world of top performers—from tech billionaires to sports legends—to reveal what really makes them successful."],
  [/Extraordinary success is never the result of individual brilliance alone; it is created by hidden advantages, cultural legacies, and extraordinary timing\./gi, "Massive success is never just about one person's genius; it is built on hidden head starts, great timing, and lucky opportunities."],
  [/An overwhelmingly disproportionate percentage of elite hockey players are born in January, February, and March\./gi, "A huge number of top hockey players are born in January, February, and March."],
  [/A tiny early advantage that leads to special opportunities, which compound into massive long-term divergence\./gi, "A small head start that opens up special practice opportunities, which snowball into a giant lead over time."],
  [/It proves that early meritocracy is often an illusion based on arbitrary cutoff rules\./gi, "It shows that early success is often less about natural talent and more about lucky calendar cutoffs."],
  [/The principle that IQ only matters up to about 120\. Beyond that point, practical intelligence, grit, and social skills decide your success\./gi, "The rule that IQ only matters up to a basic level (around 120). After that, common sense, social skills, and grit matter far more."],
  [/investigates the power of split-second decisions, revealing how our adaptive unconscious makes rapid judgments and when our snap instincts betray us\./gi, "explores how your brain makes split-second decisions in the blink of an eye, when you can trust your gut, and when your first impression tricks you."],
  [/Rapid split-second intuition can be extraordinarily accurate, but only when trained by deep experience and protected from hidden biases\./gi, "Quick gut instincts can be amazingly accurate, but only when backed by real experience and kept safe from hidden prejudices."],
  [/Drawing accurate, complex conclusions from a brief sample of behavior\./gi, "Figuring out important truths about a person or situation from just a tiny glimpse of behavior."],
  [/Allowing surface traits \(height, appearance, gender, charisma\) to hijack our snap evaluation of real competence\./gi, "Letting looks, height, or charm trick you into thinking someone is smarter or more capable than they really are."],
  [/Susan Cain demonstrates that introverts are dramatically undervalued in our loud, extrovert-obsessed culture, exploring the tremendous quiet power of thinkers, listeners, and innovators\./gi, "Susan Cain shows that quiet people have superpowers that our loud world ignores, proving that deep thinkers, great listeners, and calm leaders change history."],
  [/Introverts possess quiet superpowers—deep focus, careful listening, and prudent leadership—that our loud, extrovert-obsessed culture dangerously undervalues\./gi, "Quiet people have unique strengths—deep focus, careful listening, and calm leadership—that our loud world often overlooks."],
  [/The neurological difference in how brains handle background noise, social crowds, and sensory input\./gi, "How different brains react to loud noise, big crowds, and busy environments."],
  [/The uninterrupted time needed to practice skills, think through difficult problems, and build original work\./gi, "The quiet, uninterrupted time you need to practice, solve hard problems, and create your best work."],
  [/A personal pact where an introvert temporarily acts extroverted to advance a cause or relationship they deeply care about, in exchange for scheduled restorative alone time\./gi, "A personal deal where a quiet person turns up their social energy for an important event, and then takes quiet time alone afterward to recharge."],
  [/Solitude is the catalyst of innovation\./gi, "Great ideas are born in quiet spaces."],
  [/Clear shows that getting 1% better each day compounds exponentially\. If you improve by 1% every day for a year, you end up 37 times better\. Conversely, if you get 1% worse each day, you decline nearly to zero\./gi, "Clear shows that getting just 1% better each day adds up fast. If you improve by 1% every single day for a year, you end up 37 times better. But if you get 1% worse each day, your good habits drop down to almost nothing."],
  [/Time magnifies the margin between success and failure\. Good habits make time your ally; bad habits make time your enemy\./gi, "Time makes good choices pay off bigger, and bad choices hurt more. Good habits turn time into your best friend; bad habits turn time into your enemy."],
  [/Standardize before you optimize\./gi, "Build the simple habit first before trying to make it perfect."]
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

const updatedMindsetBooks = mindsetBooks.map(b => simplifyObject(b));

const newFileContent = header + 'const MINDSET_BOOKS = ' + JSON.stringify(updatedMindsetBooks, null, 2) + ';\n\n' + footer;

fs.writeFileSync('./src/data/books.js', newFileContent, 'utf8');
console.log('Successfully updated src/data/books.js!');
