import { OFFERS, type Offer, type OfferId } from '../config/hub'

// Where a visitor came from and which word they typed, kept for this tab only.
// Used to label the paying links, so the Money.com dashboard can say
// "TikTok, DEBT video, guide page" instead of just "site". No cookies.

const FROM: Record<string, string> = { tiktok: 'tt', instagram: 'ig', youtube: 'yt', email: 'em' }

/** The demo copy: no signups, no counting, and links labeled as a preview. */
export const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

function read(key: string) {
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value)
  } catch {
    /* storage unavailable */
  }
}

/** gawvestor.com/?from=tiktok first, then the app it was opened in, then the page that linked here. */
function detect(): string {
  const asked = new URLSearchParams(location.search).get('from')?.toLowerCase() ?? ''
  if (Object.hasOwn(FROM, asked)) return FROM[asked]
  const ua = navigator.userAgent
  if (/musical_ly|BytedanceWebview|trill_/i.test(ua)) return 'tt'
  if (/Instagram/i.test(ua)) return 'ig'
  const ref = document.referrer
  if (/\/\/([a-z0-9-]+\.)*tiktok\.com\//i.test(ref)) return 'tt'
  if (/\/\/([a-z0-9-]+\.)*instagram\.com\//i.test(ref)) return 'ig'
  if (/\/\/([a-z0-9-]+\.)*(youtube\.com|youtu\.be)\//i.test(ref)) return 'yt'
  return 'site'
}

export function count(id: string) {
  if (PREVIEW) return
  const url = `/api/click?c=${encodeURIComponent(id)}`
  try {
    if (!navigator.sendBeacon?.(url)) fetch(url, { method: 'POST', keepalive: true }).catch(() => {})
  } catch {
    /* never block the page */
  }
}

/** Run once when the page opens. Counts one visit per tab. */
export function startVisit() {
  if (read('gw-from')) return
  const from = detect()
  write('gw-from', from)
  count(`from-${from}`)
}

export const rememberWord = (word: string) => write('gw-word', word)
export const currentWord = () => read('gw-word')

/** A guide opened straight from a DM link has no typed word, so it takes the guide's own word. */
export function rememberGuideWord(word: string | undefined) {
  if (word && !read('gw-word')) write('gw-word', word)
}

/** e.g. tt-debt-guide: from TikTok, typed DEBT, tapped the link on a guide page. */
export function offerHref(offer: Offer | OfferId, spot: string): string {
  const o = typeof offer === 'string' ? OFFERS[offer] : offer
  if (!o.labeled) return o.href
  const label = [PREVIEW ? 'preview' : read('gw-from') ?? 'site', read('gw-word'), spot].filter(Boolean).join('-')
  const url = new URL(o.href)
  url.searchParams.set('s1', label.slice(0, 50))
  return url.toString()
}
