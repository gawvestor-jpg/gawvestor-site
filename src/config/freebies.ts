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
]

export const freebieBySlug = (slug?: string) => FREEBIES.find((f) => f.slug === slug)
