import fs from 'fs';
import { MONEY_BOOKS } from '../src/data/moneyBooks.js';

// Dictionary of text simplifications for Money books
const REPLACEMENTS = [
  // General hard words
  [/\butiliz(e|es|ed|ing|ation)\b/gi, 'use'],
  [/\bameliorat\w+/gi, 'improve'],
  [/\brationaliz(e|es|ed|ing|ation|ations)\b/gi, 'make excuses'],
  [/\bdichotom(y|ies)\b/gi, 'two opposites'],
  [/\bepistemolog\w+/gi, 'how we know what is true'],
  [/\bempirical\b/gi, 'real-world'],
  [/\bpanopticon\b/gi, 'a place where you are always watched'],
  [/\bconvalesc\w+/gi, 'healing'],
  [/\binexorabl\w+/gi, 'unstoppable'],
  [/\bsolips\w+/gi, 'self-absorbed'],
  [/\bbenevolen\w+/gi, 'kind and caring'],
  [/\bbourgeois\w+/gi, 'rich elites'],
  [/\bproletariat\b/gi, 'working people'],
  [/\bsurreptitious\w+/gi, 'sneaky'],
  [/\bvicissitude\w+/gi, 'ups and downs'],
  [/\bbludgeon\w+/gi, 'beaten'],
  [/\bimplicat\w+/gi, 'involved'],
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
  [/\bubiquitous\b/gi, 'found everywhere'],
  [/\binherent\b/gi, 'built-in'],
  [/\binherently\b/gi, 'naturally'],

  // Specific phrases in Money books
  [/assets that produce value without requiring your linear hourly presence/gi, 'businesses, investments, or tools that make money without you having to work every hour'],
  [/Holding ownership shares in assets that produce value without requiring your linear hourly presence\./gi, 'Owning pieces of businesses, investments, or digital tools that generate income without requiring your physical presence every hour.'],
  [/Time is finite; equity can scale to infinity\./gi, 'You only have 24 hours in a day, but ownership can grow without limits.'],
  [/Own equity or you will be an employee forever\./gi, 'Own a piece of a business or asset, or you will trade your time for money forever.'],
  [/A three-part standard: thorough fundamental analysis, protection against total loss, and reasonable return\./gi, 'A simple three-part test: research the real business, protect yourself from catastrophic losses, and aim for a fair return.'],
  [/thorough fundamental analysis/gi, 'careful research into the real business'],
  [/renders future forecasts largely unnecessary by absorbing unforeseen shocks/gi, 'protects your money even when unexpected economic storms hit'],
  [/Viewing stock market price fluctuations as emotional offers from an eccentric partner rather than objective valuations\./gi, 'Treating stock market price swings like daily offers from a moody business partner, rather than the true value of the company.'],
  [/It turns market volatility from a source of terror into an engine of opportunity\./gi, 'It turns wild market swings from a source of panic into great buying opportunities.'],
  [/The discount between the market price you pay and the estimated intrinsic value of the business\./gi, 'Buying a stock for much less than what the underlying business is truly worth.'],
  [/Measuring financial prosperity by your hourly earning power and freedom of location rather than raw annual gross income\./gi, 'Measuring wealth by how much free time and location freedom you have, not just the number on your paycheck.'],
  [/Shortening work time to limit tasks to the important, while identifying the vital few tasks to shorten work time\./gi, 'Cutting out fake busywork so you can focus entirely on the few tasks that produce 80% of your results.'],
  [/It cuts 30 hours of fake busywork out of your workweek immediately\./gi, 'It instantly eliminates hours of pointless busywork from your week.'],
  [/A business architecture where customer service, order fulfillment, and tech operations are delegated to third-party services and virtual teams\./gi, 'An automated setup where software and trusted remote services handle customer support and shipping for you.'],
  [/It decouples your income from your physical presence and time\./gi, 'It separates how much money you earn from the hours you spend sitting at a desk.'],
  [/Creating a new technology or category that solves an unsolved problem, shifting the frontier of human capability\./gi, 'Creating something genuinely new that solves an unsolved problem and opens up brand new possibilities.'],
  [/It creates non-linear wealth and transforms civilization\./gi, 'It creates massive, life-changing wealth and moves the world forward.'],
  [/A business so good at what it does that no other firm can offer a close substitute, allowing it to capture enormous long-term profits\./gi, 'A business so uniquely great at what it does that competitors cannot easily copy it, freeing it from brutal price wars.'],
  [/Dominating a small, specific group of customers before scaling to the broader market\./gi, 'Becoming the undisputed favorite for a small, specific group of people before trying to expand everywhere.'],
  [/It is much easier to achieve an 80% monopoly in a small pond than to survive in an ocean\./gi, 'It is far easier to be number one in a small niche than to survive in a crowded, noisy ocean.'],
  [/The version of a new product which allows a team to collect the maximum amount of validated learning about customers with the least effort\./gi, 'The simplest early version of a product you can put in front of real customers to test whether they actually want it.'],
  [/It prevents you from wasting years building features nobody cares about\./gi, 'It stops you from wasting months or years building things nobody wants.'],
  [/Tracking metrics that prove cause-and-effect customer engagement rather than cumulative gross vanity numbers\./gi, 'Tracking real customer behavior (like repeat usage) instead of misleading vanity metrics (like total website pageviews).'],
  [/The psychological rule that attacking someone's ego creates immediate emotional resistance, making them dig in their heels\./gi, 'The universal rule that attacking someone\'s pride makes them instantly defensive and completely unwilling to change.'],
  [/Allowing another person to preserve their dignity, even when they are mistaken\./gi, 'Letting the other person correct a mistake without feeling embarrassed or humiliated.'],
  [/Deliberately downplaying your brilliance in front of insecure bosses and mentors to keep them feeling secure\./gi, 'Never showing off or outshining an insecure boss, so they never feel threatened by your talent.'],
  [/Using concise, measured speech and deliberate pauses in meetings and negotiations\./gi, 'Speaking in short, clear sentences and using calm pauses so people listen closely to every word.'],
  [/Framing every request around what the other person gains, rather than what you need\./gi, 'Asking for things by showing what the other person gains, instead of complaining about what you need.'],
  [/Gratitude and guilt are weak, short-lived emotions; self-interest never sleeps\./gi, 'Guilt and favors fade quickly; self-interest never goes away.'],
  [/Products and content with zero marginal cost of reproduction that scale to millions of people automatically\./gi, 'Digital products like software, books, and media that cost almost nothing to replicate and can reach millions of people effortlessly.'],
  [/It allows a single engineer or writer to create billion-dollar value with zero employees\./gi, 'It lets a single developer, creator, or writer build enormous value without needing a giant company of employees.']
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

const updatedBooks = MONEY_BOOKS.map(b => simplifyObject(b));

const fileContent = `/**
 * BO2K — Curated Collection: 💰 Money / Business / Ambition (10 Volumes)
 * Simplified Natural English Edition
 */

export const MONEY_BOOKS = ${JSON.stringify(updatedBooks, null, 2)};
`;

fs.writeFileSync('./src/data/moneyBooks.js', fileContent, 'utf8');
console.log('Successfully updated src/data/moneyBooks.js!');
