import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { KEYWORDS } from '../config/freebies'
import { NotFound } from './NotFound'

export function Keyword() {
  const word = (useParams().keyword ?? '').toLowerCase()
  const to = Object.hasOwn(KEYWORDS, word) ? KEYWORDS[word] : undefined
  useEffect(() => {
    if (to) navigator.sendBeacon?.(`/api/click?c=keyword-${word}`)
  }, [to, word])
  return to ? <Navigate to={to} replace /> : <NotFound />
}
