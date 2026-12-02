import { ImageResponse } from 'next/og'

export const alt = 'Lucas Rosa — build by rosa'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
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
        <div style={{ display: 'flex', fontSize: 28, color: '#3fcf5f' }}>build by rosa</div>
        <div
          style={{
            display: 'flex',
            fontSize: 84,
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
          }}
        >
          Ideias viram produto. Mobile, web e IA, por Lucas Rosa.
        </div>
      </div>
    ),
    { ...size },
  )
}
