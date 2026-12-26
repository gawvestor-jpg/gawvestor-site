import { KEYWORDS, freebieBySlug, type Freebie } from './freebies'

// Everything on the link in bio page that pays, and which guide each one goes with.
// Change links and wording here. Nothing else needs editing.

export type OfferId = 'brokerage' | 'ira' | 'savings' | 'tradingview' | 'llc' | 'sheet'

export type Offer = {
  id: OfferId
  title: string
  line: string
  href: string
  /** Said right next to the link, never only in the footer. */
  pays: string
  /** Money.com links take ?s1=<label>, so the dashboard shows which spot earned. */
  labeled: boolean
}

const MONEY_COM = 'This link pays me if you sign up. It doesn’t cost you anything extra.'
/** Said once above a group of Money.com links. */
export const MONEY_COM_GROUP = 'These links pay me if you sign up. They don’t cost you anything extra.'

export const OFFERS: Record<OfferId, Offer> = {
  brokerage: {
    id: 'brokerage',
    title: 'Open a brokerage account',
    line: 'Compare apps with no commissions and what they’re offering new people',
    href: 'https://secure.money.com/pr/q43d3ae1ac80',
    pays: MONEY_COM,
    labeled: true,
  },
  ira: {
    id: 'ira',
    title: 'Open an IRA',
    line: 'Compare IRAs you can start with $0',
    href: 'https://secure.money.com/pr/j9e3f8df762c',
    pays: MONEY_COM,
    labeled: true,
  },
  savings: {
    id: 'savings',
    title: 'Open a savings account',
    line: 'Compare high yield savings and what each one pays',
    href: 'https://secure.money.com/pr/pd4129c53ff8',
    pays: MONEY_COM,
    labeled: true,
  },
  tradingview: {
    id: 'tradingview',
    title: 'TradingView',
    line: 'Charts for any stock. The free plan is plenty to start',
    href: 'https://www.tradingview.com/?aff_id=168754',
    pays: 'This link pays me if you upgrade. It doesn’t cost you anything extra, and the free plan is plenty.',
    labeled: false,
  },
  // Hidden until there's a link. Paste the ZenBusiness link from Money.com here
  // and it shows up under Tools. Take it out again when the offer ends.
  llc: {
    id: 'llc',
    title: 'Turn your side hustle into an LLC',
    line: 'ZenBusiness does the paperwork. You can also file it yourself with your state',
    href: '',
    pays: 'They pay me if you use it.',
    labeled: true,
  },
  // Hidden until it's for sale. Paste the Kit product link here.
  sheet: {
    id: 'sheet',
    title: 'The Paycheck Sheet, $19',
    line: 'Type in your paycheck and it does the math from my videos',
    href: '',
    pays: 'I made this one. You pay once and it’s yours.',
    labeled: false,
  },
}

/** The three account cards, always on the page. */
export const ACCOUNTS: OfferId[] = ['brokerage', 'ira', 'savings']

// Which paying link shows up with which guide. A guide that isn't listed gets brokerage.
const PAYS_WITH: Record<string, OfferId> = {
  'paycheck-sheet': 'savings',
  'emergency-fund-math': 'savings',
  'debt-payoff-plan': 'savings',
  'holiday-debt-math': 'savings',
  'credit-score-checklist': 'savings',
  'grocery-card-calculator': 'savings',
  'top-3-credit-cards-2027': 'savings',
  'nyc-vs-texas-80k': 'savings',
  'rent-vs-buy-numbers': 'savings',
  'christmas-money': 'ira',
  'roth-ira-starter-sheet': 'ira',
  '2027-tax-cheat-sheet': 'ira',
  '2027-tax-dates': 'ira',
  'net-worth-by-age': 'ira',
  '2027-stock-dates': 'tradingview',
  'january-stock-dates': 'tradingview',
  'big-week-schedule': 'tradingview',
  'nvidia-side-by-side': 'tradingview',
  'crashed-stocks-checklist': 'tradingview',
}
// The word from the video wins over the guide, since some guides answer several
// words (LIST, CARDS, APPS, ACCOUNTS and ROTH all open the start over list).
// From the money map, Dec 26: CASH, DEBT, PAYCHECK savings; ROTH, TAX IRA;
// PLAN, ETF brokerage; WATCH, APPS TradingView. SIE gets Achievable once he joins.
const PAYS_WITH_WORD: Record<string, OfferId> = {
  cash: 'savings',
  debt: 'savings',
  paycheck: 'savings',
  holiday: 'savings',
  credit: 'savings',
  cards: 'savings',
  roth: 'ira',
  tax: 'ira',
  taxday: 'ira',
  plan: 'brokerage',
  etf: 'brokerage',
  index: 'brokerage',
  list: 'brokerage',
  accounts: 'brokerage',
  watch: 'tradingview',
  apps: 'tradingview',
  next: 'tradingview',
  nvidia: 'tradingview',
  chips: 'tradingview',
}
export const offerForGuide = (slug: string, word?: string | null): Offer => {
  const byWord = word && Object.hasOwn(PAYS_WITH_WORD, word) ? PAYS_WITH_WORD[word] : undefined
  return OFFERS[byWord ?? PAYS_WITH[slug] ?? 'brokerage']
}

export type Need = {
  id: string
  label: string
  /** First one that's on the site wins, so a newer guide takes over by itself. */
  guides: string[]
  offer: OfferId
  /** Why this link goes with this need, in one line. */
  why: string
}

export const NEEDS: Need[] = [
  { id: 'stocks', label: 'Find stocks to watch', guides: [], offer: 'tradingview', why: 'To look at the charts yourself:' },
  { id: 'start', label: 'Start investing', guides: ['start-over-list'], offer: 'brokerage', why: 'When you’re ready to open one:' },
  { id: 'retire', label: 'Open a Roth IRA', guides: ['roth-ira-starter-sheet', 'start-over-list'], offer: 'ira', why: 'When you’re ready to open one:' },
  { id: 'cards', label: 'Pick a credit card', guides: ['top-3-credit-cards-2027', 'start-over-list'], offer: 'savings', why: 'I’d get your first $1,000 saved before you worry about points:' },
  { id: 'debt', label: 'Pay off my cards', guides: ['debt-payoff-plan'], offer: 'savings', why: 'A little cash saved keeps the next surprise off the card:' },
  { id: 'paycheck', label: 'Split up my paycheck', guides: ['paycheck-sheet'], offer: 'savings', why: 'For the savings part of it:' },
]

export const guideForNeed = (need: Need): Freebie | undefined =>
  need.guides.map((slug) => freebieBySlug(slug)).find(Boolean)

/** The words he says in videos, shown as shortcuts under the box. */
export const TOP_WORDS = ['plan', 'watch', 'debt', 'list', 'paycheck']

// Words that open a guide with a different name. If the guide isn't on the site yet,
// the word starts opening it the day it goes up.
const OWN_GUIDE: Record<string, string> = {
  holiday: 'holiday-debt-math',
  tax: '2027-tax-cheat-sheet',
  taxday: '2027-tax-dates',
  credit: 'credit-score-checklist',
  roth: 'roth-ira-starter-sheet',
  cards: 'top-3-credit-cards-2027',
  apps: 'money-apps-2027',
  santa: 'christmas-money',
  start: 'start-over-list',
}

/** The page a word from a video opens, or undefined if there isn't one. */
export function pageForWord(word: string): string | undefined {
  const own = Object.hasOwn(OWN_GUIDE, word) ? OWN_GUIDE[word] : undefined
  if (own && freebieBySlug(own)) return `/free/${own}`
  if (Object.hasOwn(KEYWORDS, word)) return KEYWORDS[word]
  return word === 'sie' ? '/sie/' : undefined
}
