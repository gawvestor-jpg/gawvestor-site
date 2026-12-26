// The media kit's own link preview, for when it's pasted into an email or a DM.
import { isHtml, withPreview } from '../src/server/page'

export async function onRequestGet({ next }) {
  const res = await next()
  if (!isHtml(res)) return res
  return withPreview(res, {
    title: 'Gawvestor media kit',
    description: 'Who follows Gawvestor, the most watched videos, and ways to work together.',
    path: '/mediakit',
  })
}
