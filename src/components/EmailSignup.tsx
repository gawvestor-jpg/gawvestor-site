import { useState, type FormEvent } from 'react'

// Kit (kit.com) landing page "AI Chip Map". Posting here adds the subscriber to
// Kit, which emails them the map (double opt-in, then it opens the PDF).
// Public form id, not a secret. Hosted version: https://gawvestor.kit.com/2e0d95451f
const KIT_FORM_ID = '10272700'
const KIT_ENDPOINT = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`

type Status = 'idle' | 'sending' | 'done' | 'error'

export function EmailSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(KIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email_address: email.trim() }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      setEmail('')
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
            <rect x="7" y="7" width="10" height="10" rx="1.5" />
            <path d="M10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#a9c9f2]">Free guide</p>
          <h2 id="map-heading" className="mt-1 text-[18px] font-bold leading-tight tracking-[-0.4px] text-white sm:text-[20px]">
            Get my free AI Chip Supply Chain Map + a 2-minute weekly email
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-snug text-[#c9d4e6]">
            One page on who designs, builds and powers AI chips, from someone who spent a year in the chip industry.
          </p>
        </div>
      </div>

      {status === 'done' ? (
        <p role="status" className="mt-4 rounded-[12px] bg-white/[0.08] px-4 py-3 text-[13.5px] font-semibold text-white">
          You're in. Check your inbox and tap "Open my map" to get it.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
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
            data-track="email-signup"
            disabled={status === 'sending'}
            className="min-h-12 shrink-0 rounded-[12px] bg-[#3396F1] px-5 text-[14px] font-bold text-white transition-colors hover:bg-[#4aa3f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send me the map'}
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
      <p className="mt-2.5 text-[10.5px] text-[#95a8c2]">Free. Unsubscribe anytime. Educational only, not financial advice.</p>
    </section>
  )
}
