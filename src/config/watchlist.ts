// The page behind the keyword WATCH (gawvestor.com/watch). Change this one file
// each week. Every date gets checked at the company's own site before it goes up.
export const WATCHLIST = {
  updated: 'December 24, 2026',
  title: '3 stocks I’m watching in January',
  intro: 'These are the three from my January video, with the dates to put in your calendar. Watching isn’t the same as buying, so do your own research first.',
  picks: [
    {
      name: 'TSMC',
      dates: 'January 8 and January 14',
      why: 'They make the chips that Nvidia designs. December sales come out on the 8th, and the full quarter is on the 14th.',
      note: 'I own this one.',
    },
    {
      name: 'JPMorgan',
      dates: 'January 14',
      why: 'It’s one of the first big banks to report. I’m listening for what they say about people paying their credit cards.',
      note: '',
    },
    {
      name: 'Netflix',
      dates: 'January 21',
      why: 'The stock had a rough 2026. I want to see if ads are bringing in the money they said it would.',
      note: '',
    },
  ],
} as const
