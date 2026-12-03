import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { EmailSignup } from '../components/EmailSignup'
import headshot from '../assets/headshot.jpg'
import preview from '../assets/newsletter-preview.jpg'

const WHAT_YOU_GET = [
  { k: 'Every Sunday', v: 'The 3 things I’m watching in the market this week.' },
  { k: '2 minutes', v: 'Short lines, plain English, no jargon.' },
  { k: 'Real numbers', v: 'Every number links to where it came from.' },
  { k: 'My take', v: 'What I’m watching and why. Never a buy or sell call.' },
]

export function Newsletter() {
  useEffect(() => {
    document.title = "What I'm watching this week | Gawvestor newsletter"
  }, [])

  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[680px] px-5 pb-12 pt-8 lg:max-w-[1080px] lg:px-10">
        <Link to="/" className="inline-flex items-center gap-2.5 text-[12.5px] font-semibold text-[#c9d4e6] hover:text-white">
          <img src={headshot} alt="" className="h-8 w-8 rounded-full border-2 border-[#a9cbef] object-cover" />
          Gawvestor<span className="-ml-2.5 text-[#a6c7fc]">.</span>
        </Link>

        <div className="mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">The Gawvestor newsletter</p>
            <h1 className="mt-2 text-[38px] font-[750] leading-[1.03] tracking-[-1.6px] sm:text-[48px]">
              What I’m watching this week<span className="text-[#a6c7fc]">.</span>
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#c9d4e6]">
              Hey, I’m Brandon. I spent a year working in the chip industry, and every Sunday I send one short email on
              what’s moving markets, the numbers behind it, and how I’m thinking about it. It takes about 2 minutes.
            </p>

            <ul className="mt-6 grid grid-cols-2 gap-2.5">
              {WHAT_YOU_GET.map((f) => (
                <li key={f.k} className="rounded-[14px] border border-white/10 bg-white/[0.04] px-3.5 py-3">
                  <span className="block text-[15px] font-bold tracking-[-0.3px] text-white">{f.k}</span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-[#95a8c2]">{f.v}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7" id="subscribe">
              <EmailSignup newsletter />
            </div>
          </div>

          <section className="mt-10 lg:mt-0" aria-labelledby="sample-heading">
            <div className="flex items-baseline justify-between">
              <h2 id="sample-heading" className="text-[16px] font-bold text-white">
                A sample issue
              </h2>
              <span className="text-[11.5px] text-[#95a8c2]">Dec 6, 2026</span>
            </div>
            <a
              href="/sample-issue"
              target="_blank"
              rel="noopener"
              data-track="sample-issue"
              className="group relative mt-3 block overflow-hidden rounded-[20px] border border-white/10 bg-[#eef3fb]"
            >
              <img
                src={preview}
                alt="Sample issue: Chips just did something they haven't done since 2008, with a chart of the chip index"
                width={880}
                height={2130}
                className="block h-[800px] w-full object-cover object-top lg:h-[720px]"
              />
              <span className="absolute inset-x-0 bottom-0 flex h-32 items-end justify-center bg-gradient-to-t from-[#0c1424] to-transparent pb-5">
                <span className="rounded-full bg-[#3396F1] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-lg transition-colors group-hover:bg-[#4aa3f5]">
                  Read the full sample →
                </span>
              </span>
            </a>
          </section>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-[#95a8c2]">
          The newsletter is for education only. It is not financial advice or a recommendation to buy or sell any
          security, and my views can be wrong. I disclose stocks I own when I mention them (currently Broadcom, Nvidia
          and TSMC). Some links on gawvestor.com are affiliate links, so I may earn a commission. Free, and you can
          unsubscribe anytime. Sent by Kit from hello@gawvestor.com.{' '}
          <Link to="/privacy-policy" className="underline">
            Privacy policy
          </Link>
          .
        </p>
      </main>
    </div>
  )
}
