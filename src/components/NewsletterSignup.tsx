import { useState, type FormEvent } from 'react'
import { NEWSLETTER_TAG, subscribe } from '../services/kit'
import { PREVIEW } from '../services/source'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    try {
      if (!PREVIEW) await subscribe(email, [NEWSLETTER_TAG])
      setStatus('success')
      setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm">
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-navy-200 bg-white px-4 py-3 text-base text-navy-900 placeholder:text-navy-400 sm:py-2.5 sm:text-sm transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30"
        />
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="shrink-0 rounded-full border border-green-700 bg-green-700 px-5 py-3 text-sm font-medium sm:py-2.5 tracking-wide text-white transition-all duration-200 ease-out hover:border-green-800 hover:bg-green-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'submitting' ? 'Subscribing…' : 'Subscribe'}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 text-sm">
        {status === 'success' && (
          <span className="text-green-800">You’re in. Check your email, and look in spam if it isn’t there.</span>
        )}
        {status === 'error' && (
          <span className="text-red-600">
            That didn’t go through. Try again?
          </span>
        )}
      </p>
    </form>
  )
}
