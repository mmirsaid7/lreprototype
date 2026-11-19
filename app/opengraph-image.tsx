import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Aurelia & Vance Private Estates — Architectural & Waterfront Properties'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#141414',
          position: 'relative',
          padding: '64px 72px',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Background photo layer */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&h=630&q=85"
          alt="Estate twilight background"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.55,
          }}
        />

        {/* Ambient Dark Gradient Vignette */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(20,20,20,0.95) 0%, rgba(20,20,20,0.7) 50%, rgba(20,20,20,0.4) 100%)',
          }}
        />

        {/* Top Header / Brand Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: 26,
                letterSpacing: '0.12em',
                color: '#FAF9F6',
                fontWeight: 600,
              }}
            >
              AURELIA &amp; VANCE
            </span>
            <span
              style={{
                fontSize: 12,
                letterSpacing: '0.3em',
                color: '#D0B28B',
                marginTop: 4,
                fontWeight: 500,
              }}
            >
              PRIVATE ESTATES
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(208, 178, 139, 0.15)',
              border: '1px solid rgba(208, 178, 139, 0.35)',
              padding: '8px 18px',
              borderRadius: 4,
            }}
          >
            <span
              style={{
                fontSize: 12,
                letterSpacing: '0.18em',
                color: '#FAF9F6',
                textTransform: 'uppercase',
                fontWeight: 600,
              }}
            >
              Beverly Hills · Montecito
            </span>
          </div>
        </div>

        {/* Main Content / Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '920px',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <p
            style={{
              fontSize: 14,
              letterSpacing: '0.24em',
              color: '#D0B28B',
              textTransform: 'uppercase',
              marginBottom: 16,
              fontWeight: 600,
            }}
          >
            ARCHITECTURAL &amp; WATERFRONT PROPERTIES
          </p>
          <h1
            style={{
              fontSize: 56,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#FAF9F6',
              fontWeight: 500,
              margin: 0,
            }}
          >
            Discreet Representation for Extraordinary Homes.
          </h1>
          <p
            style={{
              fontSize: 20,
              lineHeight: 1.5,
              color: 'rgba(250, 249, 246, 0.8)',
              marginTop: 18,
              marginBottom: 0,
            }}
          >
            Bespoke architectural storytelling &amp; confidential private-client advisory — led personally by Julian Vance.
          </p>
        </div>

        {/* Bottom Metrics Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.15)',
            paddingTop: 24,
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', gap: 48 }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#D0B28B' }}>$1.42B+</span>
              <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'rgba(250, 249, 246, 0.6)', textTransform: 'uppercase' }}>Closed Volume</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#D0B28B' }}>98.4%</span>
              <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'rgba(250, 249, 246, 0.6)', textTransform: 'uppercase' }}>List-to-Sale Ratio</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: '#D0B28B' }}>34%</span>
              <span style={{ fontSize: 11, letterSpacing: '0.14em', color: 'rgba(250, 249, 246, 0.6)', textTransform: 'uppercase' }}>Off-Market Closings</span>
            </div>
          </div>

          <span
            style={{
              fontSize: 13,
              letterSpacing: '0.15em',
              color: 'rgba(250, 249, 246, 0.5)',
              textTransform: 'uppercase',
            }}
          >
            Private Client Desk · DRE #02084912
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
