import { useState, type FormEvent } from 'react'
import { FEATURED_SLUG, freebieBySlug, type Freebie } from '../config/freebies'
import { offerForGuide } from '../config/hub'
import { PREVIEW } from '../services/source'
import { OfferCard } from './OfferCard'

// Kit (kit.com) landing page "AI Chip Map". Posting here adds the subscriber to
// Kit (double opt-in welcome email), tagged with the guide they asked for.
// Public form id, not a secret. Hosted version: https://gawvestor.kit.com/2e0d95451f
const KIT_FORM_ID = '10272700'
const KIT_ENDPOINT = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`

type Status = 'idle' | 'sending' | 'done' | 'error'

type Props = {
  /** The guide this box sends. Left out: the featured one. */
  freebie?: Freebie
  /** The /newsletter page: leads with the weekly email; the guides come as a bonus. */
  newsletter?: boolean
  /** After signup, show the paying link that goes with the guide. Off where it's already on screen. */
  offer?: boolean
}

const NEWSLETTER_PAGE_TAG = 26821379

/** "Debt payoff plan" -> "debt payoff plan". Names keep their capital. */
const midSentence = (s: string) =>
  /^(AI|Christmas|Nvidia|New York|January|Roth)\b/.test(s) ? s : s[0].toLowerCase() + s.slice(1)

export function EmailSignup({ freebie, newsletter, offer = true }: Props) {
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  // One guide per signup, so the Kit tag says what the person actually wanted.
  const guide = freebie ?? freebieBySlug(FEATURED_SLUG)!
  const unlocked = [guide]

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    if (PREVIEW) {
      setStatus('done')
      return
    }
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
            {newsletter ? 'Weekly email' : 'Free, one page'}
          </p>
          <h2 id="map-heading" className="mt-1 text-[18px] font-bold leading-tight tracking-[-0.4px] text-white sm:text-[20px]">
            {newsletter ? 'Be on the list when it starts' : `Get the ${midSentence(guide.short)}`}
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-snug text-[#c9d4e6]">
            {newsletter
              ? `You’ll get my ${guide.short} right away while you wait.`
              : 'It opens right here as soon as you put your email in. You’ll be on my email list too.'}
          </p>
        </div>
      </div>

      {status === 'done' ? (
        <div role="status" className="mt-4 rounded-[12px] bg-white/[0.08] px-4 py-3">
          <p className="text-[13.5px] font-semibold text-white">You’re in, here it is:</p>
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
          <p className="mt-2.5 text-[11.5px] text-[#c9d4e6]">
            I just emailed you too. Tap the button in it so my next ones reach you, and check spam if you don’t see it.
          </p>
          {offer && (
            <div className="mt-4">
              <p className="mb-2 text-[13px] font-semibold text-white">What I’d do next</p>
              <OfferCard id={offerForGuide(guide.slug).id} spot="after" showPays />
            </div>
          )}
          <a
            href="https://www.instagram.com/gawvestor"
            target="_blank"
            rel="noopener noreferrer"
            data-track="instagram-after-signup"
            className="mt-3 flex min-h-11 items-center justify-between rounded-[10px] border border-white/20 px-4 text-[13.5px] font-bold text-white hover:border-white/40"
          >
            Follow me on Instagram too
            <span aria-hidden="true">→</span>
          </a>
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
            data-track={newsletter ? 'email-signup' : `signup-${guide.slug}`}
            disabled={status === 'sending'}
            className="min-h-12 shrink-0 rounded-[12px] bg-[#3396F1] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#4aa3f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : newsletter ? 'Put me on the list' : 'Send it to me'}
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
        Free, and you can unsubscribe anytime. For education only.
      </p>
    </section>
  )
}
