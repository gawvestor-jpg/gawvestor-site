// Everything under /free/.
// 1. A guide page gets its own link preview.
// 2. A PDF that isn't on the site used to come back as a blank looking web page.
//    Now it opens that guide's page if there is one, and the home page if not.
// 3. A guide that doesn't exist answers 404, so search engines drop it.
import { FREEBIES, freebieBySlug } from '../../src/config/freebies'
import { isHtml, withPreview } from '../../src/server/page'

export async function onRequestGet({ request, next }) {
  const res = await next()
  if (!isHtml(res)) return res
  const { origin, pathname } = new URL(request.url)

  if (pathname.endsWith('.pdf')) {
    const name = pathname.slice('/free/'.length, -'.pdf'.length)
    const guide = FREEBIES.find((f) => f.slug === name && f.pdf !== pathname)
    return new Response(null, {
      status: 302,
      headers: { location: guide ? `${origin}/free/${guide.slug}` : `${origin}/`, 'cache-control': 'no-store' },
    })
  }

  const slug = pathname.slice('/free/'.length).replace(/\/$/, '')
  const guide = freebieBySlug(slug)
  if (!guide) return new Response(res.body, { status: 404, headers: res.headers })
  return withPreview(res, { title: guide.title, description: guide.blurb, path: `/free/${guide.slug}` })
}
