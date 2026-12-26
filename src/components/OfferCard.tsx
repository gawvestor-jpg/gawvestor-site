import type { ComponentType } from 'react'
import { OFFERS, type OfferId } from '../config/hub'
import { offerHref } from '../services/source'
import { ArrowUpRightIcon, BriefcaseIcon, ChartIcon, SproutIcon } from './ui/icons'

function BankIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 10 12 4l9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />
    </svg>
  )
}

const ICONS: Record<OfferId, ComponentType<{ className?: string }>> = {
  brokerage: ChartIcon,
  ira: SproutIcon,
  savings: BankIcon,
  tradingview: ChartIcon,
  llc: BriefcaseIcon,
  sheet: BriefcaseIcon,
}

type Props = {
  id: OfferId
  /** Where on the site this is. Goes in the link's label: home, need, guide, after, watch. */
  spot: string
  bright?: boolean
  /** Say who pays right under the card. Off where the section already says it. */
  showPays?: boolean
  /** Counted as pay-<link>-<track>, e.g. the guide's slug, so the site's own counts say which guide earned. */
  track?: string
}

export function OfferCard({ id, spot, bright = false, showPays = false, track }: Props) {
  const offer = OFFERS[id]
  const Icon = ICONS[id]
  if (!offer.href) return null
  // Filled in on tap too, since the word can change after this was drawn.
  const label = (el: HTMLAnchorElement) => {
    el.href = offerHref(offer, spot)
  }
  return (
    <div>
      <a
        href={offerHref(offer, spot)}
        onPointerDown={(e) => label(e.currentTarget)}
        onFocus={(e) => label(e.currentTarget)}
        data-track={`pay-${id}-${track ?? spot}`.slice(0, 44)}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className={`group flex min-h-[68px] items-center gap-3.5 rounded-[16px] border px-3.5 py-3 transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] ${
          bright
            ? 'border-[#d5e3ff] bg-[linear-gradient(120deg,#c7dbff,#e4eaff)] text-[#152542] hover:border-white'
            : 'border-[#35445d] bg-[#18253a] text-[#f0f4fb] hover:border-[#5f7aa3]'
        }`}
      >
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] ${bright ? 'bg-[#152542] text-[#c7dbff]' : 'bg-[#2f6b4f] text-[#d6f5e3]'}`}>
          <Icon className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-bold leading-tight tracking-[-0.3px]">{offer.title}</span>
          <span className={`mt-0.5 block text-[12.5px] leading-snug ${bright ? 'text-[#3a506f]' : 'text-[#c9d4e6]'}`}>{offer.line}</span>
        </span>
        <ArrowUpRightIcon className="h-4 w-4 shrink-0 opacity-70" />
      </a>
      {showPays && <p className="mt-1.5 text-[12px] leading-snug text-[#95a8c2]">{offer.pays}</p>}
    </div>
  )
}
