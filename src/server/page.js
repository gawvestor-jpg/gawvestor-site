// Used by functions/: the site is one page that fills itself in, so apps that show a
// link preview (TikTok, Instagram, iMessage) only ever see index.html. This puts the
// right title, description and address in before it goes out.

const ORIGIN = 'https://gawvestor.com'

export const isHtml = (res) => (res.headers.get('content-type') || '').includes('text/html')

export function withPreview(res, { title, description, path }) {
  const set = (attr, value) => ({ element: (el) => void el.setAttribute(attr, value) })
  return new HTMLRewriter()
    .on('title', { element: (el) => void el.setInnerContent(title.includes('Gawvestor') ? title : `${title} | Gawvestor`) })
    .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', set('content', description))
    .on('meta[property="og:title"], meta[name="twitter:title"]', set('content', title))
    .on('meta[property="og:url"]', set('content', ORIGIN + path))
    .on('link[rel="canonical"]', { element: (el) => void el.remove() })
    .on('head', { element: (el) => void el.append(`<link rel="canonical" href="${ORIGIN}${path}">`, { html: true }) })
    .transform(res)
}
