import CHECKED from './stats.json'

// ═══════════════════════════════════════════════════════════════════════
//  MEDIA KIT + PRESS: the only file to edit when numbers change.
//  Every number here was read off the live profile on the date noted.
//  Update the number AND the date together so the kit never goes stale.
// ═══════════════════════════════════════════════════════════════════════

export const PRESS = {
  outlet: 'Reuters',
  headline: 'Ahead of the US midterms, Gen Z investors are making portfolio changes',
  author: 'Hani Richter',
  date: 'Oct 22, 2026',
  href: 'https://www.reuters.com/markets/on-the-money/ahead-us-midterms-gen-z-investors-are-making-portfolio-changes-2026-10-22/',
  blurb: 'Featured in Reuters on how Gen Z investors are handling the midterms.',
  // Brandon's own line, as quoted by Reuters in its post about the story.
  quote: "When others are fearful, that's the best time to invest.",
} as const

// Follower counts are live: see functions/api/stats.js and src/hooks/useStats.ts.
export const PLATFORMS = [
  { key: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@gawvestor' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/gawvestor' },
  { key: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@gawvestor' },
] as const

const views = CHECKED.videoViews as Record<string, number>
/** 544,700 -> "544.7K". Rounds down so it never overstates. */
function viewsLabel(n: number): string {
  return n >= 1_000_000 ? `${Math.floor(n / 100_000) / 10}M` : `${Math.floor(n / 100) / 10}K`
}
const best = Math.max(...Object.values(views))

// Video view numbers come from src/config/stats.json (checked daily).
export const VIDEO_STATS = [
  { value: `${Math.floor(CHECKED.top8Views / 100_000) / 10}M+`, label: 'Views on top 8 videos' },
  { value: `${Math.floor(best / 1000)}K+`, label: 'Views on best video' },
] as const

// From TikTok Studio analytics. Update the numbers and the date together.
export const AUDIENCE_AS_OF = 'Dec 2026'
export const AUDIENCE = [
  { value: '58%', label: 'Ages 18 to 34' },
  { value: '77%', label: 'Male' },
  { value: '48%', label: 'In the US' },
] as const

// Views from stats.json. Sorted here, so the ranking stays right when a video passes another.
export const TOP_VIDEOS = [
  { title: 'Top 3 stocks to watch in August', id: '7668719382452833549', category: 'Stocks', href: 'https://www.tiktok.com/@gawvestor/video/7668719382452833549' },
  { title: 'Top chip stocks to watch', id: '7651348275534040334', category: 'Semiconductors', href: 'https://www.tiktok.com/@gawvestor/video/7651348275534040334' },
  { title: '3 stocks while the market stays resilient', id: '7660538904814128397', category: 'Markets', href: 'https://www.tiktok.com/@gawvestor/video/7660538904814128397' },
  { title: 'Small caps for your watchlist', id: '7654358396480670989', category: 'Stocks', href: 'https://www.tiktok.com/@gawvestor/video/7654358396480670989' },
  { title: 'Solid picks for tomorrow', id: '7673152300721917198', category: 'Stocks', href: 'https://www.tiktok.com/@gawvestor/video/7673152300721917198' },
  { title: 'Top 3 credit cards', id: '7669807839304633614', category: 'Personal finance', href: 'https://www.tiktok.com/@gawvestor/video/7669807839304633614' },
]
  .sort((a, b) => views[b.id] - views[a.id])
  .map((v) => ({ ...v, views: viewsLabel(views[v.id]) }))

// Only add a brand once it has paid you. Brands ask each other.
export const PARTNERS = ['Coinbase', 'TROO'] as const
// Programs whose links pay you. That isn't the same as a brand deal, so they get their own line.
export const AFFILIATES = ['Money.com', 'TradingView'] as const

export const OFFERINGS = [
  { title: 'Integrated TikTok / Reel', body: 'Your product inside a normal Gawvestor video. It’s always marked as sponsored.' },
  { title: 'Dedicated video', body: 'A full walkthrough or screen-recorded demo of your app.' },
  { title: 'Link-in-bio placement', body: 'A card on gawvestor.com, where my traffic from TikTok and Instagram lands.' },
] as const
