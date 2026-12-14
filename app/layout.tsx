import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { Providers } from '@/components/providers'
import { ScrollToTop } from '@/components/scroll-to-top'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://goodkind-2e5x.vercel.app'),
  title: 'Korean Skincare Routine and Glass Skin | Goodkind',
  description: 'Build a simple Korean skincare routine for dry, oily or sensitive skin: toner pads, collagen masks, PDRN serum and barrier creams for USA shoppers. Check live prices.',
  robots: { index: true, follow: true },
  openGraph: { siteName: 'Goodkind', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
  verification: { google: 'cp7d4AF5us_1Ru6qIk8_9NGDRR6g-okXZM_R5NmNQ3Y' },
  other: process.env.NEXT_PUBLIC_PINTEREST_VERIFY ? { 'p:domain_verify': process.env.NEXT_PUBLIC_PINTEREST_VERIFY } : {},
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f3f6f3',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([{'@context':'https://schema.org','@type':'Organization',name:'Goodkind',url:process.env.NEXT_PUBLIC_SITE_URL||'https://goodkind-2e5x.vercel.app'},{'@context':'https://schema.org','@type':'WebSite',name:'Goodkind',url:process.env.NEXT_PUBLIC_SITE_URL||'https://goodkind-2e5x.vercel.app',inLanguage:'en-US'}])}}/><ScrollToTop /><Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
