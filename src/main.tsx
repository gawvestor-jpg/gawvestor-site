import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { count, startVisit } from './services/source'

startVisit()

// Count taps on any element marked data-track="<id>" (see functions/api/click.js).
document.addEventListener(
  'click',
  (e) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]')
    const id = el?.dataset.track
    if (!id) return
    count(id)
  },
  { capture: true },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
