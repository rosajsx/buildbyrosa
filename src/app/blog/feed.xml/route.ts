import { getPosts } from '@/lib/posts'

const BASE = 'https://buildbyrosa.com'

export const dynamic = 'force-static'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function GET() {
  const posts = await getPosts()
  const items = posts
    .map(p => {
      const url = `${BASE}/blog/${p.slug}`
      return `    <item>
      <title>${esc(p.meta.pt.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.meta.pt.description)}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>build by rosa — Blog</title>
    <link>${BASE}/blog</link>
    <description>Notas de Lucas Rosa sobre desenvolvimento mobile, web e IA.</description>
    <language>pt-BR</language>
    <atom:link href="${BASE}/blog/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
