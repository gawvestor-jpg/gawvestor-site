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

// From TikTok Studio analytics, Aug 2026.
export const AUDIENCE = [
  { value: '18–24', label: 'Largest age group (~45%)' },
  { value: '~70%+', label: 'Male audience' },
  { value: 'US', label: 'Core market, plus tech-hub search traffic' },
] as const

// TikTok profile sorted by Popular; views from stats.json.
export const TOP_VIDEOS = [
  { title: 'Top 3 stocks to watch in August', views: viewsLabel(views['7668719382452833549']), category: 'Stock picks', href: 'https://www.tiktok.com/@gawvestor/video/7668719382452833549' },
  { title: 'Top chip stocks to watch', views: viewsLabel(views['7651348275534040334']), category: 'Semiconductors', href: 'https://www.tiktok.com/@gawvestor/video/7651348275534040334' },
  { title: '3 stocks while the market stays resilient', views: viewsLabel(views['7660538904814128397']), category: 'Markets', href: 'https://www.tiktok.com/@gawvestor/video/7660538904814128397' },
  { title: 'Small caps for your watchlist', views: viewsLabel(views['7654358396480670989']), category: 'Stock picks', href: 'https://www.tiktok.com/@gawvestor/video/7654358396480670989' },
  { title: 'Solid picks for tomorrow', views: viewsLabel(views['7673152300721917198']), category: 'Stock picks', href: 'https://www.tiktok.com/@gawvestor/video/7673152300721917198' },
  { title: 'Top 3 credit cards', views: viewsLabel(views['7669807839304633614']), category: 'Personal finance', href: 'https://www.tiktok.com/@gawvestor/video/7669807839304633614' },
] as const

export const PARTNERS = ['Coinbase Wallet', 'Money.com', 'Blossom', 'Freeport Markets'] as const

export const OFFERINGS = [
  { title: 'Integrated TikTok / Reel', body: 'Your product folded into a normal Gawvestor video, so it reads like content, not an ad.' },
  { title: 'Dedicated video', body: 'A full walkthrough or screen-recorded demo of your app.' },
  { title: 'Link-in-bio placement', body: 'A card on gawvestor.com, where my traffic from TikTok and Instagram lands.' },
] as const
