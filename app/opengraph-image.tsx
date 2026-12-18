import { ImageResponse } from 'next/og'
import { profile } from '@/content/site'

export const alt = profile.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Share image used when your link is posted on social media. Generated from your name and role. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0B0B0E', color: '#F3F2EE' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 28 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: '#8C84FF' }} />
          {profile.location}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 40, marginTop: 20, color: '#A0A0AC' }}>{profile.role}</div>
        </div>
      </div>
    ),
    size,
  )
}
