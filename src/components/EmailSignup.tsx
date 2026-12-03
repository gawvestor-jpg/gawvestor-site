import { useState, type FormEvent } from 'react'
import { FREEBIES, type Freebie } from '../config/freebies'

// Kit (kit.com) landing page "AI Chip Map". Posting here adds the subscriber to
// Kit (double opt-in welcome email), tagged with the guide they asked for.
// Public form id, not a secret. Hosted version: https://gawvestor.kit.com/2e0d95451f
const KIT_FORM_ID = '10272700'
const KIT_ENDPOINT = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`

type Status = 'idle' | 'sending' | 'done' | 'error'

type Props = {
  /** One guide (its own page). Left out: the homepage box, which offers every guide. */
  freebie?: Freebie
  /** The /newsletter page: leads with the weekly email; the guides come as a bonus. */
  newsletter?: boolean
}

const NEWSLETTER_PAGE_TAG = 26821379

export function EmailSignup({ freebie, newsletter }: Props) {
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const unlocked = freebie ? [freebie] : FREEBIES

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(KIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email_address: email.trim(),
          first_name: firstName.trim() || undefined,
          tags: [...unlocked.map((f) => f.tagId), ...(newsletter ? [NEWSLETTER_PAGE_TAG] : [])],
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      setEmail('')
      setFirstName('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="map"
      aria-labelledby="map-heading"
      className="relative overflow-hidden rounded-[20px] border border-[#3396F1]/40 bg-[linear-gradient(135deg,rgba(51,150,241,0.18),rgba(51,150,241,0.04))] px-4 py-5 sm:px-6"
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#3396F1] text-white"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[22px] w-[22px]">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6M8 13h8M8 17h5" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">
            {freebie ? 'Free cheat sheet' : newsletter ? 'Every Sunday' : 'Free guides'}
          </p>
          <h2 id="map-heading" className="mt-1 text-[18px] font-bold leading-tight tracking-[-0.4px] text-white sm:text-[20px]">
            {freebie
              ? `Get the free ${freebie.short} + my 2-minute weekly email`
              : newsletter
                ? "Get What I'm watching this week, free"
                : 'Get my free guides + a 2-minute weekly email'}
          </h2>
          {freebie ? (
            <p className="mt-1.5 text-[12.5px] leading-snug text-[#c9d4e6]">Download it right after you sign up.</p>
          ) : newsletter ? (
            <p className="mt-1.5 text-[12.5px] leading-snug text-[#c9d4e6]">
              Plus all 4 free guides, right after you sign up.
            </p>
          ) : (
            <ul className="mt-2 space-y-1 text-[12.5px] leading-snug text-[#c9d4e6]">
              {FREEBIES.map((f) => (
                <li key={f.slug} className="flex gap-2">
                  <span aria-hidden="true" className="text-[#a6c7fc]">✓</span>
                  {f.short}
                </li>
              ))}
              <li className="flex gap-2">
                <span aria-hidden="true" className="text-[#a6c7fc]">✓</span>
                What I'm watching, every Sunday, in 2 minutes
              </li>
            </ul>
          )}
        </div>
      </div>

      {status === 'done' ? (
        <div role="status" className="mt-4 rounded-[12px] bg-white/[0.08] px-4 py-3">
          <p className="text-[13.5px] font-semibold text-white">You're in. Here {unlocked.length > 1 ? 'they are' : 'it is'}:</p>
          <div className="mt-2.5 flex flex-col gap-2">
            {unlocked.map((f) => (
              <a
                key={f.slug}
                href={f.pdf}
                target="_blank"
                rel="noopener"
                data-track={`download-${f.slug}`}
                className="flex min-h-11 items-center justify-between rounded-[10px] bg-[#3396F1] px-4 text-[13.5px] font-bold text-white hover:bg-[#4aa3f5]"
              >
                {f.short}
                <span aria-hidden="true">↓</span>
              </a>
            ))}
          </div>
          <p className="mt-2.5 text-[11.5px] text-[#c9d4e6]">Check your inbox too and tap the button to confirm, so the weekly email reaches you.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <label htmlFor="map-name" className="sr-only">
            First name (optional)
          </label>
          <input
            id="map-name"
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="min-h-12 min-w-0 rounded-[12px] border border-white/15 bg-[#0c1424]/70 px-4 text-[16px] text-white placeholder:text-[#7d90ab] focus:border-[#a6c7fc] focus:outline-none focus:ring-2 focus:ring-[#a6c7fc]/40 sm:w-[34%]"
          />
          <label htmlFor="map-email" className="sr-only">
            Email address
          </label>
          <input
            id="map-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-12 min-w-0 flex-1 rounded-[12px] border border-white/15 bg-[#0c1424]/70 px-4 text-[16px] text-white placeholder:text-[#7d90ab] focus:border-[#a6c7fc] focus:outline-none focus:ring-2 focus:ring-[#a6c7fc]/40"
          />
          <button
            type="submit"
            data-track={freebie ? `signup-${freebie.slug}` : 'email-signup'}
            disabled={status === 'sending'}
            className="min-h-12 shrink-0 rounded-[12px] bg-[#3396F1] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#4aa3f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : freebie ? 'Send it to me' : newsletter ? 'Subscribe free' : 'Get the free guides'}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-2 text-[12px] text-[#ffb4b4]">
          That didn't go through. Try again, or use{' '}
          <a href="https://gawvestor.kit.com/2e0d95451f" className="underline">
            this signup page
          </a>
          .
        </p>
      )}
      <p className="mt-2.5 text-[10.5px] text-[#95a8c2]">
        Free. Unsubscribe anytime. Educational only, not financial advice.
        {!freebie && !newsletter && (
          <>
            {' '}
            <a href="/newsletter" data-track="newsletter-link" className="font-semibold text-[#a6c7fc] underline-offset-2 hover:underline">
              See a sample issue →
            </a>
          </>
        )}
      </p>
    </section>
  )
}
