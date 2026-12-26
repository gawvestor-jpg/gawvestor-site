import { Link } from 'react-router-dom'
import { HubPicker } from '../components/HubPicker'
import { usePageMeta } from '../hooks/usePageMeta'
import headshot from '../assets/headshot.jpg'

// Someone who lands here usually typed a word from a video, so give them the word box.
export function NotFound() {
  usePageMeta('Page not found', undefined, null)

  return (
    <div className="min-h-screen bg-[#0c1424] bg-[radial-gradient(at_50%_0%,#213752_0px,transparent_47%)] font-sans text-[#f4f6fc] antialiased">
      <main className="mx-auto max-w-[560px] px-5 pb-12 pt-8">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2.5 text-[12.5px] font-semibold text-[#c9d4e6] hover:text-white">
          <img src={headshot} alt="" className="h-8 w-8 rounded-full border-2 border-[#a9cbef] object-cover" />
          Gawvestor
        </Link>
        <h1 className="mt-7 text-[30px] font-[750] leading-[1.08] tracking-[-1.2px]">That page isn’t here</h1>
        <p className="mb-7 mt-2 text-[15px] leading-relaxed text-[#c9d4e6]">
          The link might be old or have a typo in it. You can still find the guide you wanted.
        </p>
        <HubPicker />
      </main>
    </div>
  )
}
