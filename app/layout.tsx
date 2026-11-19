import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-cormorant', display: 'swap', weight: ['400', '500', '600'] })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'Aurelia & Vance Private Estates | Architectural & Waterfront Properties',
  description: 'Discreet representation for extraordinary homes. Bespoke architectural storytelling and private-client advisory by Aurelia & Vance Private Estates.',
  openGraph: {
    title: 'Aurelia & Vance Private Estates',
    description: 'Architectural & Waterfront Properties — discreet representation for extraordinary homes.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' }, { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' }, { url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#FAF9F6' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}<SpeedInsights /></body></html>
}
