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
    title: 'The AI Chip Supply Chain Map',
    short: 'AI Chip Supply Chain Map',
    blurb: 'One page on who designs, builds and powers AI chips, from someone who spent a year in the chip industry.',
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
    title: 'Chip selloff cheat sheet',
    short: 'Chip selloff cheat sheet',
    blurb: 'Every number from my chip selloff video in one place, with where each one came from.',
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
    title: 'Christmas money starter guide',
    short: 'Christmas money starter guide',
    blurb: 'Got cash for Christmas? The few things I wish I understood before I started investing, in plain words.',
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
    title: 'Chip ETFs cheat sheet',
    short: 'Chip ETFs cheat sheet',
    blurb: 'SMH vs SOXX side by side, straight from the fund companies’ own pages.',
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
    title: 'My 2027 buy list',
    short: '2027 buy list',
    blurb: 'A one page worksheet to make your buy list now, while you are calm, so you are not guessing when the market turns red.',
    inside: [
      'The 3 mistakes to avoid going into 2027',
      'A fill in buy list for your own research',
      'How to check what your fund really holds',
    ],
    pdf: '/free/2027-buy-list.pdf',
    tagId: 27547124,
  },
  {
    slug: 'index-fund',
    title: "What's actually inside your index fund",
    short: 'Index fund breakdown',
    blurb: 'What QQQ and S&P 500 funds really hold, and what happens to your fund when a giant like Anthropic gets added.',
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
    title: 'The 5 number paycheck sheet',
    short: 'Paycheck sheet',
    blurb: 'Find your paycheck in the table and see what goes to bills, fun, savings, retirement and your 401k match.',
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
    title: '3 apps, 3 accounts, 3 cards, 3 funds',
    short: 'Start over list',
    blurb: 'If I had to start over with my money in 2027, this is the whole list and what each one is for.',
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
]

export const freebieBySlug = (slug?: string) => FREEBIES.find((f) => f.slug === slug)
