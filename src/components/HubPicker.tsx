import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { NEEDS, TOP_WORDS, guideForNeed, pageForWord } from '../config/hub'
import { count } from '../services/source'
import { EmailSignup } from './EmailSignup'
import { OfferCard } from './OfferCard'

/** The top of the page: type the word from the video, or say what you came to do. */
export function HubPicker() {
  const navigate = useNavigate()
  const [word, setWord] = useState('')
  const [missed, setMissed] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const panel = useRef<HTMLDivElement>(null)

  function go(e: FormEvent) {
    e.preventDefault()
    const typed = word.toLowerCase().replace(/[^a-z0-9]/g, '')
    if (!typed) return
    // SIE is its own app, so it needs a real page load.
    if (typed === 'sie') location.assign('/sie/')
    else if (pageForWord(typed)) navigate(`/${typed}`)
    else {
      setMissed(word.trim())
      count('word-missed')
    }
  }

  function pick(id: string) {
    const next = open === id ? null : id
    setOpen(next)
    if (next) requestAnimationFrame(() => panel.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  }

  const need = NEEDS.find((n) => n.id === open)
  const guide = need && guideForNeed(need)

  return (
    <>
      <section aria-labelledby="word-heading">
        <h2 id="word-heading" className="text-[17px] font-bold tracking-[-0.4px] text-white">
          Came from a video?
        </h2>
        <form onSubmit={go} className="mt-2.5 flex gap-2">
          <label htmlFor="word" className="sr-only">
            The word I said in the video
          </label>
          <input
            id="word"
            value={word}
            onChange={(e) => {
              setWord(e.target.value)
              setMissed('')
            }}
            autoComplete="off"
            autoCapitalize="characters"
            enterKeyHint="go"
            placeholder="Type the word I said"
            className="min-h-12 min-w-0 flex-1 rounded-[12px] border border-white/20 bg-[#0c1424]/70 px-4 text-[16px] font-semibold text-white placeholder:font-normal placeholder:text-[#8fa2bd] focus:border-[#a6c7fc] focus:outline-none focus:ring-2 focus:ring-[#a6c7fc]/40"
          />
          <button
            type="submit"
            className="min-h-12 shrink-0 rounded-[12px] bg-[#1b74d8] px-5 text-[14px] font-bold text-white hover:bg-[#1a6fd0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
          >
            Open it
          </button>
        </form>
        {missed && (
          <p role="alert" className="mt-2 text-[13px] text-[#ffd9a8]">
            I don’t have one called “{missed}”. Try one of these, or pick what you need below.
          </p>
        )}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {TOP_WORDS.map((w) => (
            <Link
              key={w}
              to={`/${w}`}
              className="flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.05] px-2.5 text-[11.5px] font-bold tracking-[0.2px] text-[#dbe5f5] hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
            >
              {w.toUpperCase()}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-7" aria-labelledby="need-heading">
        <h2 id="need-heading" className="text-[17px] font-bold tracking-[-0.4px] text-white">
          Or, what do you want to do?
        </h2>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {NEEDS.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-expanded={open === n.id}
              aria-controls="need-panel"
              data-track={`need-${n.id}`}
              onClick={() => pick(n.id)}
              className={`min-h-[52px] rounded-[14px] border px-3 text-left text-[14px] font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc] ${
                open === n.id
                  ? 'border-[#a6c7fc] bg-[#3396F1]/30 text-white'
                  : 'border-white/15 bg-white/[0.05] text-white hover:border-white/35'
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <div id="need-panel" ref={panel} className="scroll-my-4">
          {need && (
            <div key={need.id} className="mt-3 grid gap-3">
              {guide ? (
                <EmailSignup freebie={guide} offer={false} />
              ) : (
                <Link
                  to="/watch"
                  data-track="watch"
                  className="rounded-[16px] border border-[#3396F1]/50 bg-[#3396F1]/15 px-4 py-4 hover:border-[#a6c7fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a6c7fc]"
                >
                  <span className="block text-[17px] font-bold text-white">3 stocks I’m watching</span>
                  <span className="mt-0.5 block text-[13px] text-[#c9d4e6]">The list and the dates. No email needed.</span>
                </Link>
              )}
              <div>
                <p className="mb-2 text-[13px] text-[#c9d4e6]">{need.why}</p>
                <div className="grid gap-3">
                  {need.id === 'paycheck' && <OfferCard id="sheet" spot="need-paycheck" showPays />}
                  <OfferCard id={need.offer} spot={`need-${need.id}`} showPays />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
