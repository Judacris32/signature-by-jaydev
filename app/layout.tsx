import type { Metadata, Viewport } from 'next'
import './globals.css'
import { profile, seo, theme } from '@/content/site'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ThemeScript } from '@/components/layout/ThemeScript'

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: seo.title, template: `%s · ${profile.name}` },
  description: seo.description,
  openGraph: { type: 'website', title: seo.title, description: seo.description, siteName: profile.name },
  twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F7' },
    { media: '(prefers-color-scheme: dark)', color: '#0B0B0E' },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-accent={theme.accent} className={theme.defaultMode === 'dark' ? 'dark' : undefined} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
