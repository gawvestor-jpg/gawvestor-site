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
    slug: "paycheck-sheet",
    title: "The 5 numbers for your paycheck",
    short: "Paycheck sheet",
    blurb: "Find your paycheck in the table and see how much goes to bills, fun, savings, retirement and your 401k match.",
    inside: [
      "All 5 numbers done for you at 5 paycheck sizes",
      "Your 3 check months in 2027",
      "Blanks for your own paycheck",
    ],
    pdf: '/free/paycheck-sheet.pdf',
    tagId: 27824491,
  },
  {
    slug: "emergency-fund-math",
    title: "How much cash is too much?",
    short: "Emergency fund math",
    blurb: "The math from my video, plus blanks so you can find your own number and where the rest could go.",
    inside: [
      "3 and 6 month numbers by monthly bills",
      "What 4 different places could do with $10,000",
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
    slug: "grocery-card-calculator",
    title: "Is a $95 card worth it?",
    short: "Grocery card calculator",
    blurb: "Find what you spend on groceries every week and see which of the 3 cards pays you more.",
    inside: [
      "The winner at 8 grocery budgets",
      "Which stores don't count",
      "A formula that works on any card",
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
  {
    slug: "holiday-debt-math",
    title: "The holiday debt payoff math",
    short: "Holiday debt math",
    blurb: "What to pay each month to clear holiday debt in 6, 12 or 18 months, with blanks for your own number.",
    inside: [
      "The monthly payment for 4 balances",
      "The 0% cards I looked at and what each one costs",
      "What to say when you call for a lower rate",
    ],
    pdf: '/free/holiday-debt-math.pdf',
    tagId: 27892668,
  },
  {
    slug: "2027-tax-cheat-sheet",
    title: "The 2027 tax numbers",
    short: "2027 tax cheat sheet",
    blurb: "What changed on January 1, how tax brackets really work, and the new Saver's Match.",
    inside: [
      "2026 and 2027 numbers side by side",
      "How a $75,000 salary really gets taxed",
      "What to check if your parents claim you",
    ],
    pdf: '/free/2027-tax-cheat-sheet.pdf',
    tagId: 27892669,
  },
  {
    slug: "credit-score-checklist",
    title: "The January credit score checklist",
    short: "Credit score checklist",
    blurb: "What people with a perfect 850 do, turned into a short checklist for this month.",
    inside: [
      "You next to the average person and the 850 people",
      "How much to keep on your card for your limit",
      "Which date to pay by",
    ],
    pdf: '/free/credit-score-checklist.pdf',
    tagId: 27892670,
  },
  {
    slug: "roth-ira-starter-sheet",
    title: "What to put in your Roth IRA",
    short: "Roth IRA starter sheet",
    blurb: "The three funds from my video, what they cost, and how to actually buy one.",
    inside: [
      "3 index funds at Fidelity and Schwab",
      "The 2026 deadline and income limits",
      "The step a lot of people miss",
    ],
    pdf: '/free/roth-ira-starter-sheet.pdf',
    tagId: 27892671,
  },
  {
    slug: "top-3-credit-cards-2027",
    title: "Which of the 3 cards is yours?",
    short: "Credit card breakdown",
    blurb: "The three cards from my video side by side, plus a quick way to pick one.",
    inside: [
      "Fees, cash back and bonuses side by side",
      "Who each card is for, and who should skip all 3",
      "What each one would pay you",
    ],
    pdf: '/free/top-3-credit-cards-2027.pdf',
    tagId: 27892672,
  },
  {
    slug: "january-stock-dates",
    title: "The January stock dates",
    short: "January stock dates",
    blurb: "The stocks from my January watchlists, with the dates and the one number I'm looking at in each.",
    inside: [
      "The confirmed dates and times",
      "The days that can move the whole market",
      "3 things to check when a company reports",
    ],
    pdf: '/free/january-stock-dates.pdf',
    tagId: 27892673,
  },
  {
    slug: "money-apps-2027",
    title: "3 money apps and how to set them up",
    short: "Money apps list",
    blurb: "The three apps from my video, what they cost, and the first thing to do in each one.",
    inside: [
      "What each app is for",
      "How to set up each one",
      "How to tell if the paid one is worth it",
    ],
    pdf: '/free/money-apps-2027.pdf',
    tagId: 27892674,
  },
  {
    slug: "2027-tax-dates",
    title: "The 2027 tax dates to know",
    short: "2027 tax dates",
    blurb: "The big 2027 tax dates on one page, the forms to wait for, and how to get your refund faster.",
    inside: [
      "The dates to put in your phone",
      "Every form to wait for before you file",
      "What to do if you owe",
    ],
    pdf: '/free/2027-tax-dates.pdf',
    tagId: 27892675,
  },
  {
    slug: "3-accounts",
    title: "3 accounts I'd open in my 20s",
    short: "3 accounts list",
    blurb: "The three accounts from my video, the exact ones I'd look at, and what to check before you open them.",
    inside: [
      "3 savings accounts and what they paid in December",
      "What to know before you open a Roth IRA",
      "The order I'd do it in",
    ],
    pdf: '/free/3-accounts.pdf',
    tagId: 27892676,
  },
  {
    slug: "dogs-of-the-dow-2027",
    title: "The 2027 Dogs of the Dow",
    short: "2027 Dogs of the Dow",
    blurb: "The 10 most hated stocks in the Dow for 2027, set at the December 31 close, and how last year's list did against the Dow.",
    inside: [
      "All 10 with their December 31 dividend yields",
      "How the strategy works in 3 lines",
      "How the 2026 Dogs did against the Dow",
    ],
    pdf: '/free/dogs-of-the-dow-2027.pdf',
    tagId: 28130700,
  },
]

export const freebieBySlug = (slug?: string) => FREEBIES.find((f) => f.slug === slug)

// What the homepage leads with. PLAN is the guide people have asked for most so far.
export const FEATURED_SLUG = '2027-buy-list'

// Shown under "More free guides" on each guide page, in order.
export const HOME_GUIDES = ['start-over-list', 'paycheck-sheet', 'debt-payoff-plan', 'index-fund']

// gawvestor.com/<keyword> opens the right page, so the word he says in a video
// also works typed into a browser. Lower case.
export const KEYWORDS: Record<string, string> = {
  watch: '/watch', january: '/watch', february: '/watch',
  plan: '/free/2027-buy-list', rally: '/free/2027-buy-list',
  list: '/free/start-over-list', cards: '/free/top-3-credit-cards-2027', apps: '/free/money-apps-2027',
  accounts: '/free/3-accounts', roth: '/free/roth-ira-starter-sheet',
  tax: '/free/2027-tax-cheat-sheet', taxday: '/free/2027-tax-dates',
  debt: '/free/debt-payoff-plan', holiday: '/free/holiday-debt-math', credit: '/free/credit-score-checklist',
  paycheck: '/free/paycheck-sheet', index: '/free/index-fund', cash: '/free/emergency-fund-math',
  house: '/free/rent-vs-buy-numbers', next: '/free/2027-stock-dates', bigday: '/free/big-week-schedule',
  networth: '/free/net-worth-by-age', age: '/free/net-worth-by-age', grocery: '/free/grocery-card-calculator',
  nvidia: '/free/nvidia-side-by-side', city: '/free/nyc-vs-texas-80k', crash: '/free/crashed-stocks-checklist',
  crashed: '/free/crashed-stocks-checklist', chips: '/free/chip-selloff', etf: '/free/ai-chip-map',
  dogs: '/free/dogs-of-the-dow-2027', dow: '/free/dogs-of-the-dow-2027',
}
