// Signup and payday picker for the search pages (public/*.html).
// Same Kit form as src/components/EmailSignup.tsx. Public form id, not a secret.
const KIT = 'https://app.kit.com/forms/10272700/subscriptions'
const count = (id) => navigator.sendBeacon?.(`/api/click?c=${encodeURIComponent(id)}`)

for (const form of document.querySelectorAll('form[data-guide]')) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    const { guide, tag, label } = form.dataset
    const button = form.querySelector('button')
    const status = form.parentElement.querySelector('[role=status]')
    button.disabled = true
    status.textContent = 'Sending…'
    try {
      const res = await fetch(KIT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email_address: form.email.value.trim(), tags: [Number(tag)] }),
      })
      if (!res.ok) throw new Error(String(res.status))
      count(`signup-${guide}`)
      const open = Object.assign(document.createElement('a'), {
        className: 'open',
        href: `/free/${guide}.pdf`,
        target: '_blank',
        rel: 'noopener',
        textContent: `Open the ${label}`,
      })
      form.replaceWith(open)
      status.textContent = 'You’re in! I just emailed you too. Tap the button in it so my next ones reach you.'
    } catch {
      button.disabled = false
      status.textContent = 'That didn’t go through. Try again in a minute.'
    }
  })
}

/** Months in 2027 with 3 paydays, for someone paid every 2 weeks who gets paid on this date. */
export function threeCheckMonths(iso) {
  const DAY = 864e5
  const start = Date.UTC(2027, 0, 1)
  const end = Date.UTC(2027, 11, 31)
  let day = Date.parse(iso)
  if (Number.isNaN(day)) return null
  day -= Math.floor((day - start) / (14 * DAY)) * 14 * DAY
  const months = Array.from({ length: 12 }, () => [])
  for (; day <= end; day += 14 * DAY) months[new Date(day).getUTCMonth()].push(new Date(day).getUTCDate())
  return months.flatMap((days, m) =>
    days.length === 3
      ? [{ month: new Date(Date.UTC(2027, m, 1)).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' }), days }]
      : [],
  )
}

const payday = document.querySelector('#payday')
payday?.addEventListener('input', () => {
  const found = threeCheckMonths(payday.value)
  document.querySelector('#months').textContent = found
    ? found.map(({ month, days }) => `${month} (${days.join(', ')})`).join(' and ').replace(/ and (?=.* and )/g, ', ')
    : ''
})
