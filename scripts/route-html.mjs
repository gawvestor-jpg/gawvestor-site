// After the build: give every page its own HTML file with its own title, description
// and canonical. Without this, Google gets the home page's tags on every address
// and treats the guides as copies of the home page. Cloudflare Pages serves
// dist/free/x.html at /free/x, and React still takes over once it loads.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import ts from 'typescript'

// Cloudflare's Node can't import a .ts file, so turn freebies.ts into plain JS first.
const freebiesJs = ts.transpileModule(readFileSync('src/config/freebies.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText
const { FREEBIES } = await import('data:text/javascript;base64,' + Buffer.from(freebiesJs).toString('base64'))

const SITE = 'https://gawvestor.com'
const home = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html changed, nothing matches ${pattern}`)
  return html.replace(pattern, () => value)
}

function page(path, title, description, body = '') {
  const url = SITE + path
  let html = home
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)} | Gawvestor</title>`)
  html = swap(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`)
  // The home page's index.html has no canonical (the site audit took it out so
  // other addresses don't claim to be the home page), so add one per page.
  html = /<link rel="canonical"[^>]*>/.test(html)
    ? html.replace(/<link rel="canonical"[^>]*>/, () => `<link rel="canonical" href="${url}" />`)
    : html.replace('</head>', () => `  <link rel="canonical" href="${url}" />\n  </head>`)
  html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`)
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
  writeFileSync(`dist${path}.html`, html)
}

mkdirSync('dist/free', { recursive: true })
for (const f of FREEBIES) {
  const list = f.inside.map((line) => `<li>${esc(line)}</li>`).join('')
  page(`/free/${f.slug}`, `${f.title} (free)`, f.blurb, `<h1>${esc(f.title)}</h1><p>${esc(f.blurb)}</p><ul>${list}</ul>`)
}
page('/watch', '3 stocks I’m watching this month', 'The three stocks from the latest Gawvestor video, with the dates to put in your calendar.')
page('/newsletter', 'Newsletter', 'The weekly Gawvestor email: a few market stories in plain English.')
page('/mediakit', 'Media Kit', 'Gawvestor media kit: audience, top videos, press, and partnership options.')
page('/disclaimer', 'Disclaimer', 'Gawvestor content is for education and entertainment.')
page('/privacy-policy', 'Privacy Policy', 'How Gawvestor collects, uses, and protects the information you share through this site.')
page('/terms', 'Terms of Service', 'The terms that govern your use of the Gawvestor website.')
console.log(`route-html: ${FREEBIES.length + 6} pages got their own title and canonical`)
