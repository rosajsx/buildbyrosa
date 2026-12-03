import { ImageResponse } from 'next/og'
import { getPost } from '@/lib/posts'

export const alt = 'build by rosa — Blog'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0b0a',
          color: '#f5f5f2',
          padding: 72,
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#ff6fb1' }}>build by rosa / blog</div>
        <div
          style={{
            display: 'flex',
            fontSize: 76,
            fontWeight: 300,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
          }}
        >
          {post?.meta.pt.title ?? 'Blog'}
        </div>
      </div>
    ),
    { ...size },
  )
}
