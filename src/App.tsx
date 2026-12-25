import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToTop } from './components/ScrollToTop'
import { Home } from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { Terms } from './pages/Terms'
import { Disclaimer } from './pages/Disclaimer'
import { NotFound } from './pages/NotFound'
import { MediaKit } from './pages/MediaKit'
import { Freebie } from './pages/Freebie'
import { Newsletter } from './pages/Newsletter'
import { Watch } from './pages/Watch'
import { Keyword } from './pages/Keyword'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/mediakit" element={<MediaKit />} />
        <Route path="/media-kit" element={<MediaKit />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/free/:slug" element={<Freebie />} />
        <Route path="/watch" element={<Watch />} />
        <Route path="/:keyword" element={<Keyword />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
