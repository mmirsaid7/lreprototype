import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
  weight: ['400', '500', '600'],
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

// Resolve site base URL for absolute canonical and social share previews
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? (process.env.NEXT_PUBLIC_SITE_URL.startsWith('http')
      ? process.env.NEXT_PUBLIC_SITE_URL
      : `https://${process.env.NEXT_PUBLIC_SITE_URL}`)
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'https://aureliavance.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Aurelia & Vance Private Estates | Architectural & Waterfront Properties',
    template: '%s | Aurelia & Vance Private Estates',
  },
  description:
    'Discreet representation for extraordinary homes. Bespoke architectural storytelling, confidential private-client advisory, and off-market executions led personally by Julian Vance.',
  applicationName: 'Aurelia & Vance Private Estates',
  authors: [{ name: 'Julian Vance' }, { name: 'Aurelia & Vance Private Estates' }],
  creator: 'Julian Vance',
  publisher: 'Aurelia & Vance Private Estates',
  keywords: [
    'Architectural Real Estate',
    'Waterfront Estates',
    'Private Client Advisory',
    'Julian Vance',
    'Beverly Hills Real Estate',
    'Montecito Architecture',
    'Malibu Luxury Homes',
    'Off-Market Properties',
    'Whisper Mandate',
    'Trophy Estates',
  ],
  category: 'real estate',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Aurelia & Vance Private Estates',
    title: 'Aurelia & Vance Private Estates | Architectural & Waterfront Properties',
    description:
      'Discreet representation for extraordinary homes. Bespoke architectural storytelling, confidential private-client advisory, and off-market executions led personally by Julian Vance.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Aurelia & Vance Private Estates — Discreet Representation for Extraordinary Homes',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aurelia & Vance Private Estates | Architectural & Waterfront Properties',
    description:
      'Discreet representation for extraordinary homes. Bespoke architectural storytelling and confidential private-client advisory.',
    creator: '@aureliavance',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Aurelia & Vance Private Estates — Discreet Representation for Extraordinary Homes',
      },
    ],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/icon.svg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#141414' },
  ],
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}
