import { useEffect } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { pageForWord } from '../config/hub'
import { count, rememberWord } from '../services/source'
import { NotFound } from './NotFound'

export function Keyword() {
  const word = (useParams().keyword ?? '').toLowerCase()
  const to = word === 'sie' ? undefined : pageForWord(word)
  useEffect(() => {
    if (!to) return
    rememberWord(word)
    count(`keyword-${word}`)
  }, [to, word])
  return to ? <Navigate to={to} replace /> : <NotFound />
}
