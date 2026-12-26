import { OfferCard } from '../components/OfferCard'
import { Link } from 'react-router-dom'
import { EmailSignup } from '../components/EmailSignup'
import { usePageMeta } from '../hooks/usePageMeta'
import { WATCHLIST } from '../config/watchlist'
import headshot from '../assets/headshot.jpg'

// The page behind WATCH. The list is open, no email needed: it's what the video promised.
export function Watch() {
  usePageMeta(WATCHLIST.title, 'The three stocks from the latest Gawvestor video, with the dates to put in your calendar.', '/watch')
  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[560px] px-5 pb-12 pt-8">
        <Link to="/" className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-[#c9d4e6] hover:text-white">
          <img src={headshot} alt="" className="h-8 w-8 rounded-full border-2 border-[#a9cbef] object-cover" />
          Gawvestor
        </Link>
        <p className="mt-8 text-[12px] text-[#a9c9f2]">Checked {WATCHLIST.updated}</p>
        <h1 className="mt-2 text-[34px] font-[750] leading-[1.05] tracking-[-1.4px] sm:text-[40px]">{WATCHLIST.title}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-[#c9d4e6]">{WATCHLIST.intro}</p>
        <ol className="mt-6 grid gap-3">
          {WATCHLIST.picks.map((p) => (
            <li key={p.name} className="rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-4">
              <h2 className="text-[19px] font-bold text-white">{p.name}</h2>
              <p className="mt-0.5 text-[13.5px] font-semibold text-[#a6c7fc]">{p.dates}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#c9d4e6]">{p.why} {p.note}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <p className="mb-2 text-[13px] font-semibold text-white">To look at the charts yourself</p>
          <OfferCard id="tradingview" spot="watch" showPays />
        </div>
        <div className="mt-6"><EmailSignup /></div>
        <p className="mt-8 text-[11.5px] leading-relaxed text-[#95a8c2]">
          For education only, and not a recommendation to buy or sell anything. Companies can move their dates.
        </p>
      </main>
    </div>
  )
}
