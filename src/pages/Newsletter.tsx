import { Link } from 'react-router-dom'
import { EmailSignup } from '../components/EmailSignup'
import { usePageMeta } from '../hooks/usePageMeta'
import headshot from '../assets/headshot.jpg'

type Issue = {
  date: string
  title: string
  publishedUrl: string
}

// Add an issue once it has been sent. The archive box shows up with the first one.
const ISSUES: Issue[] = []

const issueDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

export function Newsletter() {
  usePageMeta(
    'Weekly email',
    'Brandon Gaw’s weekly email on what moved the market and what he’s watching next. Free, and about 2 minutes.',
    '/newsletter',
  )

  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[680px] px-5 pb-12 pt-7 lg:max-w-[1080px] lg:px-10 lg:pt-10">
        <Link to="/" className="inline-flex items-center gap-2.5 rounded-sm text-[13px] font-semibold text-[#c9d4e6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]">
          <img src={headshot} alt="" className="h-8 w-8 rounded-full border-2 border-[#a9cbef] object-cover" />
          <span>Gawvestor<span className="text-[#a6c7fc]">.</span></span>
        </Link>

        <header className="mt-8 max-w-[760px] lg:mt-12">
          <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">The Gawvestor newsletter</p>
          <h1 className="mt-2 text-[39px] font-[750] leading-[1.04] tracking-[-1.6px] sm:text-[54px]">
            What I’m watching this week<span className="text-[#a6c7fc]">.</span>
          </h1>
          <p className="mt-4 max-w-[470px] text-[15.5px] leading-relaxed text-[#c9d4e6]">
            Hey, I’m Brandon. I’m starting a short weekly email on what moved the market, what I’m watching next, and
            why. It’ll be free and take about 2 minutes to read.
          </p>
        </header>

        <div className="mt-7 grid gap-6 lg:mt-9 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
          <EmailSignup newsletter />

          {ISSUES.length > 0 && <section aria-labelledby="archive-heading" className="rounded-[20px] border border-white/12 bg-white/[0.04] px-4 py-5 sm:px-6">
            <h2 id="archive-heading" className="text-[19px] font-bold tracking-[-0.4px] text-white">
              Issue archive
            </h2>
            <ul className="mt-3 divide-y divide-white/10 border-t border-white/10">
              {ISSUES.map((issue) => (
                <li key={issue.date} className="pt-3">
                  <time dateTime={issue.date} className="block text-[12px] font-semibold text-[#a9c9f2]">
                    {issueDate.format(new Date(issue.date))}
                  </time>
                  <a href={issue.publishedUrl} className="mt-1 inline-flex min-h-11 items-center font-semibold text-white underline decoration-[#a6c7fc] underline-offset-4 hover:text-[#a6c7fc]">
                    {issue.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>}
        </div>

        <footer className="mt-9 border-t border-white/10 pt-5 text-[12px] leading-relaxed text-[#95a8c2]">
          <Link to="/privacy-policy" className="rounded-sm underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]">
            Privacy policy
          </Link>
          <span className="mx-2.5" aria-hidden="true">·</span>
          <Link to="/disclaimer" className="rounded-sm underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]">
            Financial disclaimer
          </Link>
        </footer>
      </main>
    </div>
  )
}
