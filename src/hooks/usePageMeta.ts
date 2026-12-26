import { useEffect } from 'react'

const DEFAULT_TITLE = 'Gawvestor | Stocks, Tech & Personal Finance'
const DEFAULT_DESCRIPTION =
  'Gawvestor breaks down markets, investing, tech supply chains, and personal finance into clear, jargon-free stories for young adults. Follow along or get in touch.'

const ORIGIN = 'https://gawvestor.com'

/** Add or update one tag in <head>. Returns it, so it can be taken out again. */
function headTag(tag: 'link' | 'meta', key: 'rel' | 'name', name: string, attr: string, value: string) {
  let el = document.head.querySelector(`${tag}[${key}="${name}"]`)
  if (!el) {
    el = document.createElement(tag)
    el.setAttribute(key, name)
    document.head.append(el)
  }
  el.setAttribute(attr, value)
  return el
}

// This is a client-rendered SPA, so per-route titles/descriptions are set via
// the DOM. Link previews for guides and the media kit come from functions/.
// `path` is the page's one real address. Pass null for a page that doesn't exist,
// and search engines are told to skip it.
export function usePageMeta(title?: string, description?: string, path?: string | null) {
  useEffect(() => {
    if (path) {
      headTag('link', 'rel', 'canonical', 'href', ORIGIN + path)
      return
    }
    if (path === undefined) return
    document.head.querySelector('link[rel="canonical"]')?.remove()
    const robots = headTag('meta', 'name', 'robots', 'content', 'noindex')
    return () => robots.remove()
  }, [path])

  useEffect(() => {
    document.title = title ? `${title} | Gawvestor` : DEFAULT_TITLE

    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta) {
      meta.content = description ?? DEFAULT_DESCRIPTION
    }

    return () => {
      document.title = DEFAULT_TITLE
      if (meta) {
        meta.content = DEFAULT_DESCRIPTION
      }
    }
  }, [title, description])
}
