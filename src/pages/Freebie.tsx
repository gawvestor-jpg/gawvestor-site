import { Link, useParams } from 'react-router-dom'
import { EmailSignup } from '../components/EmailSignup'
import { FEATURED_SLUG, HOME_GUIDES, KEYWORDS, freebieBySlug } from '../config/freebies'
import { NotFound } from './NotFound'
import { OfferCard } from '../components/OfferCard'
import { offerForGuide } from '../config/hub'
import { currentWord, rememberGuideWord } from '../services/source'
import { usePageMeta } from '../hooks/usePageMeta'
import headshot from '../assets/headshot.jpg'

export function Freebie() {
  const { slug } = useParams()
  const freebie = freebieBySlug(slug)

  usePageMeta(
    freebie ? `${freebie.title} (free)` : 'Page not found',
    freebie?.blurb,
    freebie ? `/free/${freebie.slug}` : null,
  )

  // Label this guide's paying link with its own word (e.g. tt-debt-guide) when nobody typed one.
  if (freebie) rememberGuideWord(Object.keys(KEYWORDS).find((w) => KEYWORDS[w] === `/free/${freebie.slug}`))

  if (!freebie) return <NotFound />
  const others = [FEATURED_SLUG, ...HOME_GUIDES]
    .filter((s) => s !== freebie.slug)
    .map((s) => freebieBySlug(s)!)

  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[560px] px-5 pb-12 pt-8">
        <Link to="/" className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-[#c9d4e6] hover:text-white">
          <img src={headshot} alt="" className="h-8 w-8 rounded-full border-2 border-[#a9cbef] object-cover" />
          Gawvestor<span className="-ml-2.5 text-[#a6c7fc]">.</span>
        </Link>

        <p className="mt-8 text-[10.5px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">Free, one page</p>
        <h1 className="mt-2 text-[34px] font-[750] leading-[1.05] tracking-[-1.4px] sm:text-[40px]">
          {freebie.title}
          <span className="text-[#a6c7fc]">.</span>
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#c9d4e6]">{freebie.blurb}</p>

        <ul className="mt-5 space-y-2">
          {freebie.inside.map((line) => (
            <li key={line} className="flex gap-2.5 text-[14px] text-white">
              <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3396F1] text-[11px] font-bold">
                ✓
              </span>
              {line}
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <EmailSignup freebie={freebie} offer={false} />
        </div>

        <div className="mt-5">
          <p className="mb-2 text-[13px] font-semibold text-white">Goes with this one</p>
          <OfferCard id={offerForGuide(freebie.slug, currentWord()).id} spot="guide" track={freebie.slug} showPays />
        </div>

        <section className="mt-9 border-t border-white/10 pt-6" aria-labelledby="more-heading">
          <h2 id="more-heading" className="text-[15px] font-bold text-white">More free guides</h2>
          <div className="mt-3 grid gap-2">
            {others.map((f) => (
              <Link
                key={f.slug}
                to={`/free/${f.slug}`}
                className="flex min-h-12 items-center justify-between rounded-[12px] border border-white/10 bg-white/[0.04] px-4 text-[13.5px] font-semibold text-white hover:border-white/25"
              >
                {f.title}
                <span aria-hidden="true" className="text-[#a6c7fc]">→</span>
              </Link>
            ))}
          </div>
        </section>

        <p className="mt-8 text-[10.5px] leading-relaxed text-[#95a8c2]">
          For education only, and not a recommendation to buy or sell anything. Some links on
          gawvestor.com are affiliate links, so I may earn a commission.
        </p>
      </main>
    </div>
  )
}
