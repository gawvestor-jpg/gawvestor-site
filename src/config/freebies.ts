// Free guides behind the Kit signup. Each signup tags the subscriber in Kit
// with the guide they asked for (tag ids from Kit, public, not secrets).
export type Freebie = {
  slug: string
  title: string
  short: string
  blurb: string
  inside: string[]
  pdf: string
  tagId: number
}

export const FREEBIES: Freebie[] = [
  {
    slug: 'ai-chip-map',
    title: "The AI chip map",
    short: "AI chip map",
    blurb: "One page on who designs AI chips, who builds them and who powers them. I spent a year working in the industry, so this is how I keep track of it.",
    inside: [
      'The 6 layers every AI server needs',
      'Well known public companies in each layer',
      'A short first-investment checklist',
    ],
    pdf: '/ai-chip-supply-chain-map.pdf',
    tagId: 26787063,
  },
  {
    slug: 'chip-selloff',
    title: "The chip selloff in one page",
    short: 'Chip selloff cheat sheet',
    blurb: "Every number from my December video, with where I got each one.",
    inside: [
      'The two month streak, and the last time it happened',
      'Why it fell, and what bounced',
      'Dates to put on your calendar',
    ],
    pdf: '/free/chip-selloff-cheat-sheet.pdf',
    tagId: 26787064,
  },
  {
    slug: 'christmas-money',
    title: "What I’d do with Christmas money",
    short: 'Christmas money starter guide',
    blurb: "Got some cash for Christmas? Here are the few things I wish I knew before I started investing.",
    inside: [
      'The Santa Claus rally and its record',
      'The 2026 Roth IRA limit and deadline',
      'What an index fund and an expense ratio are',
    ],
    pdf: '/free/christmas-money-starter-guide.pdf',
    tagId: 26787065,
  },
  {
    slug: 'chip-etfs',
    title: "SMH vs SOXX",
    short: 'Chip ETFs cheat sheet',
    blurb: "Two chip funds next to each other, so you can see what you’d really own before you pick one.",
    inside: [
      'Holdings, fees and fund size',
      'How much Nvidia each one holds',
      'Why that made November so different',
    ],
    pdf: '/free/chip-etfs-cheat-sheet.pdf',
    tagId: 26787066,
  },
  {
    slug: '2027-buy-list',
    title: "My 2027 buy list",
    short: '2027 buy list',
    blurb: "Write down what you’d buy and at what price now, while you’re calm. Then when the market’s red you already know what to do.",
    inside: [
      "The 3 mistakes I’d avoid going into 2027",
      "A blank list for your own stocks and prices",
      "How to see what your fund actually holds",
    ],
    pdf: '/free/2027-buy-list.pdf',
    tagId: 27547124,
  },
  {
    slug: 'index-fund',
    title: "What’s actually inside your index fund",
    short: 'Index fund breakdown',
    blurb: "What QQQ and S&P 500 funds really hold, and what happens to yours when a company as big as Anthropic gets added.",
    inside: [
      'The top holdings in QQQ and SPY, with dates',
      'Why index funds are forced to buy a new giant',
      'A 2 minute way to check your own fund',
    ],
    pdf: '/free/index-fund.pdf',
    tagId: 27547913,
  },
  {
    slug: 'paycheck-sheet',
    title: "The 5 numbers for your paycheck",
    short: 'Paycheck sheet',
    blurb: "Find your paycheck in the table and see how much goes to bills, fun, savings, retirement and your 401k match.",
    inside: [
      'All 5 numbers done for you at 5 paycheck sizes',
      'How to check your own 401k match',
      'Blanks for your own paycheck',
    ],
    pdf: '/free/paycheck-sheet.pdf',
    tagId: 27824491,
  },
  {
    slug: 'emergency-fund-math',
    title: 'How much cash is too much?',
    short: 'Emergency fund math',
    blurb: 'The math from my video, plus blanks so you can find your own emergency fund number in about 3 minutes.',
    inside: [
      '3 and 6 month numbers by monthly bills',
      'What extra cash is costing you',
      "Where I'd put the extra",
    ],
    pdf: '/free/emergency-fund-math.pdf',
    tagId: 27824492,
  },
  {
    slug: 'rent-vs-buy-numbers',
    title: 'Rent vs buy: every number we used',
    short: 'Rent vs buy numbers',
    blurb: 'Who is richer at 40, the renter or the buyer? Every number and assumption from the video, and what flips the answer.',
    inside: [
      'The score at 25, 30, 35 and 40',
      'The full first month cost of owning',
      '4 changes that flip the winner',
    ],
    pdf: '/free/rent-vs-buy-numbers.pdf',
    tagId: 27824493,
  },
  {
    slug: '2027-stock-dates',
    title: "3 stocks, and the dates I'm watching",
    short: '2027 stock dates',
    blurb: "SpaceX, Eli Lilly and Apple in 2027, with the dates I'm watching and which ones are actually locked in.",
    inside: [
      '7 dates for your calendar',
      "What I'm watching for each company",
      '3 questions before you buy any stock',
    ],
    pdf: '/free/2027-stock-dates.pdf',
    tagId: 27824494,
  },
  {
    slug: 'big-week-schedule',
    title: 'The January 27 schedule',
    short: 'January 27 schedule',
    blurb: "ASML, the Fed, growth and inflation in about a day and a half. Here's the order and what I'm looking for.",
    inside: [
      'Every event with Eastern and Pacific times',
      "What I'm looking for in each one",
      "What I'm doing about it",
    ],
    pdf: '/free/big-week-schedule.pdf',
    tagId: 27824495,
  },
  {
    slug: 'net-worth-by-age',
    title: 'Net worth at every age',
    short: 'Net worth by age',
    blurb: 'What the middle family is worth at every age, straight from the Federal Reserve, and how to get your own number.',
    inside: [
      'The middle and the average for every age group',
      'Why the average lies to you',
      'A 2 minute worksheet for your own number',
    ],
    pdf: '/free/net-worth-by-age.pdf',
    tagId: 27824496,
  },
  {
    slug: 'start-over-list',
    title: "3 apps, 3 accounts, 3 cards and 3 funds",
    short: 'Start over list',
    blurb: "If I had to start over with my money in 2027, this is the whole list and what I’d use each one for.",
    inside: [
      'All 12, with what each one costs',
      'What to watch out for on each card',
      "The order I'd do it in",
    ],
    pdf: '/free/start-over-list.pdf',
    tagId: 27824497,
  },
  {
    slug: 'grocery-card-calculator',
    title: 'Is a $95 card worth it?',
    short: 'Grocery card calculator',
    blurb: 'Find what you spend on groceries every week and see if the free card or the $95 card wins.',
    inside: [
      'The winner at 8 grocery budgets',
      "Which stores don't count",
      'A formula that works on any card',
    ],
    pdf: '/free/grocery-card-calculator.pdf',
    tagId: 27824498,
  },
  {
    slug: 'nvidia-side-by-side',
    title: 'Nvidia: 2 years, side by side',
    short: 'Nvidia side by side',
    blurb: 'Almost the same stock price, about three times the business. Here are the numbers next to each other.',
    inside: [
      'Sales, profit and price, two years apart',
      'Why people are nervous',
      'How to do this for any stock you own',
    ],
    pdf: '/free/nvidia-side-by-side.pdf',
    tagId: 27824499,
  },
  {
    slug: 'nyc-vs-texas-80k',
    title: '$80,000 in New York vs Texas',
    short: 'New York vs Texas breakdown',
    blurb: 'What $80,000 really leaves you in New York City and Houston, line by line, after taxes, rent and getting around.',
    inside: [
      'Every tax line for both cities',
      "What's left in 5 different setups",
      'The 40 times rent rule',
    ],
    pdf: '/free/nyc-vs-texas-80k.pdf',
    tagId: 27824500,
  },
  {
    slug: 'debt-payoff-plan',
    title: 'My plan to pay off credit cards',
    short: 'Debt payoff plan',
    blurb: 'The same steps from the video on one page. List your cards, hit the highest rate first, and roll each payment into the next one.',
    inside: [
      'A table to list your own cards and put them in order',
      'What rolling payments over looks like with 3 cards',
      'How much faster a bigger payment gets you out',
    ],
    pdf: '/free/debt-payoff-plan.pdf',
    tagId: 27829951,
  },
  {
    slug: 'crashed-stocks-checklist',
    title: 'What I check before I buy a stock that crashed',
    short: 'Crashed stocks checklist',
    blurb: 'A stock that’s down 60% isn’t automatically cheap. These are the questions I go through before I even think about buying it.',
    inside: [
      'How much it has to go up just to get back to even',
      'A 6 question checklist',
      'FICO, FIS and Intuit as examples',
    ],
    pdf: '/free/crashed-stocks-checklist.pdf',
    tagId: 27547929,
  },
]

// What the homepage leads with. PLAN is the guide people have asked for most so far.
export const FEATURED_SLUG = '2027-buy-list'

// The homepage grid, in order. Everything else stays on its own page.
export const HOME_GUIDES = ['start-over-list', 'paycheck-sheet', 'debt-payoff-plan', 'index-fund']

// gawvestor.com/<keyword> opens the right page, so the word he says in a video
// also works typed into a browser. Lower case.
export const KEYWORDS: Record<string, string> = {
  watch: '/watch', january: '/watch', february: '/watch',
  plan: '/free/2027-buy-list', rally: '/free/2027-buy-list',
  list: '/free/start-over-list', cards: '/free/start-over-list', apps: '/free/start-over-list',
  accounts: '/free/start-over-list', roth: '/free/start-over-list',
  debt: '/free/debt-payoff-plan', holiday: '/free/debt-payoff-plan', credit: '/free/debt-payoff-plan',
  paycheck: '/free/paycheck-sheet', index: '/free/index-fund', cash: '/free/emergency-fund-math',
  house: '/free/rent-vs-buy-numbers', next: '/free/2027-stock-dates', bigday: '/free/big-week-schedule',
  networth: '/free/net-worth-by-age', age: '/free/net-worth-by-age', grocery: '/free/grocery-card-calculator',
  nvidia: '/free/nvidia-side-by-side', city: '/free/nyc-vs-texas-80k', crash: '/free/crashed-stocks-checklist',
  crashed: '/free/crashed-stocks-checklist', chips: '/free/chip-selloff', etf: '/free/ai-chip-map',
}

export const freebieBySlug = (slug?: string) => FREEBIES.find((f) => f.slug === slug)
