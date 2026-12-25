import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FEATURED_SLUG, HOME_GUIDES, freebieBySlug } from '../config/freebies'
import { EmailSignup } from '../components/EmailSignup'
import mostWatchedThumb from '../assets/most-watched.jpg'
import { BrandForm } from '../components/BrandForm'
import { usePageMeta } from '../hooks/usePageMeta'
import { SOCIAL_LINKS, FOOTER } from '../config/content'
import { PRESS, TOP_VIDEOS } from '../config/mediakit'
import CHECKED from '../config/stats.json'
import { ChartIcon, SproutIcon, ArrowUpRightIcon, SOCIAL_ICONS } from '../components/ui/icons'
import headshot from '../assets/headshot.jpg'
import { useStats, floorK, INSTAGRAM_ACTIVE } from '../hooks/useStats'

const LINKS = [
  {
    title: 'Open a brokerage account',
    subtitle: 'Compare apps with no commissions and what they’re offering new people',
    href: 'https://secure.money.com/pr/q43d3ae1ac80?s1=site-brokerage',
    track: 'brokerage',
    variant: 'light',
    Icon: ChartIcon,
  },
  {
    title: 'Open an IRA',
    subtitle: 'Compare IRAs you can start with $0',
    href: 'https://secure.money.com/pr/j9e3f8df762c?s1=site-ira',
    track: 'ira',
    variant: 'dark',
    Icon: SproutIcon,
  },
] as const

const CARD_STYLES = {
  light:
    'border-[#d5e3ff] bg-[linear-gradient(120deg,#c7dbff,#e4eaff)] text-[#152542] shadow-[0_10px_30px_-12px_rgba(166,199,252,0.55)] hover:border-white hover:shadow-[0_14px_36px_-12px_rgba(166,199,252,0.75)]',
  violet:
    'border-[#4a4f8a] bg-[linear-gradient(120deg,#2d3166,#232b42)] text-[#f0f4fb] hover:border-[#7076c9]',
  dark: 'border-[#35445d] bg-[linear-gradient(120deg,#1c2c45,#18253a)] text-[#f0f4fb] hover:border-[#5f7aa3]',
} as const

const BADGE_STYLES = {
  light: 'bg-[#152542] text-[#c7dbff]',
  violet: 'bg-[#5865f2] text-white',
  dark: 'bg-[#2f6b4f] text-[#d6f5e3]',
} as const

const VIDEO_VIEWS = Object.values(CHECKED.videoViews as Record<string, number>)
const BIG_VIDEOS = VIDEO_VIEWS.filter((v) => v >= 500_000).length
const TOP = TOP_VIDEOS[0]
const LINKEDIN = 'https://www.linkedin.com/in/brandongaw'

export function Home() {
  usePageMeta()
  const [formOpen, setFormOpen] = useState(false)
  const stats = useStats()

  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[680px] px-5 pb-10 pt-6 sm:px-[42px] lg:grid lg:max-w-[1120px] lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-14">
        <p className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#e7edf9] lg:hidden">Gawvestor</p>

        <header className="mt-6 text-center lg:sticky lg:top-14 lg:mt-0 lg:self-start lg:text-left">
          <div className="mx-auto h-28 w-28 overflow-hidden lg:mx-0 lg:h-32 lg:w-32 rounded-full border-[3px] border-[#a9cbef] shadow-[0_0_0_6px_rgba(169,203,239,0.12)]">
            <img src={headshot} alt="Gawvestor" className="h-full w-full object-cover" />
          </div>
          <h1 className="mt-5 text-[52px] font-[750] leading-none tracking-[-2.6px] sm:text-[70px] sm:tracking-[-3.5px] lg:text-[64px]">
            Gawvestor<span className="text-[#a6c7fc]">.</span>
          </h1>
          <p className="mt-4 text-[17px] tracking-[-0.3px] text-[#e1e8f4] sm:text-[19px]">
            Stocks and money, for people in their 20s
          </p>
          <p className="mt-2 text-[12.5px] text-[#95a8c2] lg:text-[13px]">
            Join <span className="font-semibold text-white">{floorK(stats.total)}</span> people following along
          </p>
          <p className="mt-6 hidden max-w-[330px] text-[14.5px] leading-relaxed text-[#c9d4e6] lg:block">
            Hey, I'm Brandon. I'm 22, I have six figures invested, and I make videos about the stocks I'm watching and
            what to do with your first real paychecks.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 lg:justify-start">
            {SOCIAL_LINKS.filter((link) => INSTAGRAM_ACTIVE || link.label !== 'Instagram').map((link) => {
              const Icon = SOCIAL_ICONS[link.label]
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-track={link.label.toLowerCase()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 text-[12.5px] sm:px-4 sm:text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            <a
              href="/newsletter"
              data-track="newsletter-header"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#a6c7fc] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
            >
              Weekly email <span aria-hidden="true">→</span>
            </a>
            <a
              href="#about"
              data-track="about-link"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#a6c7fc] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
            >
              About Brandon <span aria-hidden="true">↓</span>
            </a>
          </div>
        </header>

        <div className="min-w-0">
        <div className="mt-8 lg:mt-0">
          <EmailSignup freebie={freebieBySlug(FEATURED_SLUG)} />
        </div>

        <section className="mt-9" aria-labelledby="guides-heading">
          <h2 id="guides-heading" className="text-[20px] font-bold tracking-[-0.5px] text-white">
            From the videos<span className="text-[#a6c7fc]">.</span>
          </h2>
          <p className="mt-1 text-[12.5px] text-[#95a8c2]">All free. Tap the one you came for.</p>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
            <Link to="/watch" data-track="watch" className="rounded-[14px] border border-[#3396F1]/50 bg-[#3396F1]/15 px-4 py-3.5 transition-colors hover:border-[#a6c7fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] sm:col-span-2">
              <span className="block text-[15px] font-bold leading-snug text-white">3 stocks I'm watching</span>
              <span className="mt-0.5 block text-[12px] leading-snug text-[#c9d4e6]">The list and the dates. No email needed.</span>
            </Link>
            {HOME_GUIDES.map((slug) => freebieBySlug(slug)!).map((g) => (
              <Link key={g.slug} to={`/free/${g.slug}`} data-track={`guide-${g.slug}`} className="flex items-center rounded-[14px] border border-white/10 bg-white/[0.04] px-4 py-3.5 text-[14px] font-semibold leading-snug text-white transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]">
                {g.title}
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-9" aria-labelledby="links-heading">
          <h2 id="links-heading" className="text-[20px] font-bold tracking-[-0.5px] text-white">
            Ready to open an account?
          </h2>
          <p className="mt-1 text-[12.5px] text-[#95a8c2]">These go to Money.com, and they pay me if you sign up. It doesn’t cost you anything extra.</p>
          <div className="mt-3.5 grid gap-3">
            {LINKS.map(({ subtitle, title, href, variant, Icon, track }, i) => {
              const isLight = variant === 'light'
              const isHero = i === 0
              const muted = isLight ? 'text-[#3a506f]' : 'text-[#c9d4e6]'
              return (
                <a
                  key={title}
                  href={href}
                  data-track={track}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className={`group relative flex items-center gap-4 ${isHero ? 'min-h-[92px] py-4' : 'min-h-[76px]'} overflow-hidden rounded-[20px] border px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] sm:px-5 ${CARD_STYLES[variant]}`}
                >
                  {isLight && <span aria-hidden="true" className="card-shine" />}
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${BADGE_STYLES[variant]}`}
                  >
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    {isHero && (
                      <span className="mb-1 inline-block rounded-full bg-[#152542] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#c7dbff]">
                        Start here
                      </span>
                    )}
                    <span className={`block font-[700] leading-tight tracking-[-0.5px] ${isHero ? 'text-[19px]' : 'text-[18px]'}`}>{title}</span>
                    <span className={`mt-1 block text-[12.5px] leading-snug ${muted}`}>{subtitle}</span>
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isLight ? 'bg-[#152542]/10' : 'bg-white/10'
                    }`}
                  >
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </a>
              )
            })}
          </div>
          <a
            href="/sie/"
            data-track="sie"
            className="group mt-4 flex min-h-12 items-center gap-3 rounded-[14px] border border-white/10 bg-white/[0.03] px-4 py-2.5 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#a6c7fc]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z" />
                <path d="m9 9 2 2 4-4" />
              </svg>
            </span>
            <span className="min-w-0 flex-1 text-[13px] text-[#c9d4e6]">
              <span className="font-semibold text-white">Studying for the SIE?</span> Free prep
            </span>
            <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-[#95a8c2] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </section>

        <section className="mt-9" aria-labelledby="press-heading">
          <a
            href={PRESS.href}
            data-track="reuters"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-[20px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] px-5 py-5 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] sm:px-6"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-8 select-none text-[140px] font-bold leading-none text-white/[0.04]">
              ”
            </span>
            <span className="flex items-center justify-between">
              <span id="press-heading" className="text-[10.5px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">
                Featured in {PRESS.outlet}
              </span>
              <span className="text-[11px] text-[#95a8c2]">{PRESS.date}</span>
            </span>
            <span className="mt-3 block text-[19px] font-semibold leading-snug tracking-[-0.4px] text-white sm:text-[21px]">
              “{PRESS.quote}”
            </span>
            <span className="mt-2.5 block text-[12.5px] leading-snug text-[#c9d4e6]">
              That's Warren Buffett's rule, and it's what I told Reuters about investing through the midterms.
            </span>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors group-hover:bg-white/15">
              Read the story
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </section>


        <section className="mt-4" aria-labelledby="top-video-heading">
          <a
            href={TOP.href}
            data-track="most-watched"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-stretch gap-4 overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.04] p-3 pr-4 transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
          >
            <span className="relative block w-[96px] shrink-0 overflow-hidden rounded-[14px] sm:w-[112px]">
              <img
                src={mostWatchedThumb}
                alt="Brandon talking to camera in his most watched video"
                width={320}
                height={336}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </span>
            </span>
            <span className="flex min-w-0 flex-col justify-center py-1">
              <span id="top-video-heading" className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">
                Most watched
              </span>
              <span className="mt-1.5 block text-[15px] font-semibold leading-snug tracking-[-0.3px] text-white sm:text-[16px]">
                “August is going to be one of the most important months for these three stocks all year.”
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#c9d4e6]">
                <span className="font-semibold text-white">{TOP.views} views</span> on TikTok
                <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </a>
        </section>

        <section id="about" className="mt-9 scroll-mt-6" aria-labelledby="about-heading">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">About Brandon</p>
          <h2 id="about-heading" className="mt-2 text-[21px] font-bold leading-tight tracking-[-0.5px]">
            Engineer by training, investor because I love it<span className="text-[#a6c7fc]">.</span>
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#c9d4e6]">
            I'm Brandon Gaw. I'm finishing my engineering degree, and I spent a year working in the semiconductor
            industry. I also passed the SIE, which is the first exam people take to work in finance. I started
            Gawvestor because nobody explained this stuff to me in normal words, and now{' '}
            {floorK(stats.total)} of you follow along.
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5">
            {[
              { k: 'Engineering', v: 'Graduating March 2027' },
              { k: '1 year', v: 'in the semiconductor industry' },
              { k: 'SIE passed', v: 'Securities Industry Essentials' },
              { k: 'Reuters', v: `Quoted, ${PRESS.date}` },
              { k: floorK(stats.total), v: 'followers across platforms' },
              { k: BIG_VIDEOS > 1 ? `${BIG_VIDEOS} videos` : '500K+', v: BIG_VIDEOS > 1 ? 'over 500K views each' : 'views on my top video' },
            ].map((f) => (
              <li key={f.k} className="rounded-[14px] border border-white/10 bg-white/[0.04] px-3.5 py-3">
                <span className="block text-[15px] font-bold tracking-[-0.3px] text-white">{f.k}</span>
                <span className="mt-0.5 block text-[11.5px] leading-snug text-[#95a8c2]">{f.v}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={LINKEDIN}
              data-track="linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0a66c2] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#0b75de] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
              Connect on LinkedIn
            </a>
            <a
              href="/mediakit"
              data-track="about-mediakit"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
            >
              Media kit
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        <section className="mt-8 border-t border-white/10 pt-7" aria-labelledby="work-heading">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">For brands &amp; creators</p>
          <h2 id="work-heading" className="mt-2 max-w-[300px] text-[21px] font-bold leading-tight tracking-[-0.5px]">
            Let's make something worth watching.
          </h2>
          <p className="mt-2 text-[12.5px] text-[#e1e8f4]">Have a collaboration in mind? Let's talk.</p>

          <button
            type="button"
            aria-expanded={formOpen}
            data-track="work-with-me"
            onClick={() => setFormOpen((open) => !open)}
            className="mt-5 flex min-h-11 w-full items-center justify-between rounded-[11px] border border-[#35445d] bg-[#1b2740] px-4 text-[12.5px] font-bold text-white transition-colors hover:border-[#4b5d7d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
          >
            Work with me
            <span aria-hidden="true" className="text-base leading-none">
              {formOpen ? '−' : '+'}
            </span>
          </button>

          {formOpen && (
            <div className="mt-3 rounded-[16px] bg-white p-4 text-left sm:p-5">
              <BrandForm />
            </div>
          )}

          <a
            href="/mediakit"
            data-track="mediakit"
            className="mt-3 flex min-h-11 w-full items-center justify-between rounded-[11px] border border-[#35445d] bg-transparent px-4 text-[12.5px] font-bold text-white transition-colors hover:border-[#4b5d7d] hover:bg-[#1b2740] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
          >
            View media kit
            <ArrowUpRightIcon className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${FOOTER.email}`}
            data-track="email"
            className="mt-6 inline-block text-[11.5px] text-[#c9d4e6] hover:text-white"
          >
            {FOOTER.email} ↗
          </a>
        </section>
        </div>
      </main>

      <footer className="mx-auto max-w-[560px] lg:max-w-[1120px] border-t border-white/10 px-5 pb-10 pt-8 text-center">
        <p className="text-[22px] font-bold tracking-[-0.8px]">
          Gawvestor<span className="text-[#a6c7fc]">.</span>
        </p>
        <nav className="mt-5 flex flex-wrap justify-center gap-5 text-[11px] text-[#e1e8f4]">
          {FOOTER.links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <p className="mx-auto mt-5 max-w-[360px] text-[9.5px] leading-relaxed text-[#95a8c2]">
          © {new Date().getFullYear()} {FOOTER.copyrightName}. {FOOTER.disclaimerNote}
        </p>
      </footer>
    </div>
  )
}
