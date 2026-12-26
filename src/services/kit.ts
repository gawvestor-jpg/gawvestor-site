// Kit (kit.com) landing page "AI Chip Map". Posting here adds the subscriber to the
// list, tagged with what they asked for. Public form id, not a secret.
// Hosted version: https://gawvestor.kit.com/2e0d95451f
const KIT_FORM_ID = '10272700'
const KIT_ENDPOINT = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`

/** Signed up for the emails, not for one guide. */
export const NEWSLETTER_TAG = 26821379

/** Throws if Kit didn't take it. */
export async function subscribe(email: string, tags: number[], firstName = '') {
  const res = await fetch(KIT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email_address: email.trim(), first_name: firstName.trim() || undefined, tags }),
  })
  if (!res.ok) throw new Error(String(res.status))
}
