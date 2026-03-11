import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Archivo_Black } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from '@/components/language-context'
import { HtmlLangUpdater } from '@/components/html-lang-updater'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

const archivoBlack = Archivo_Black({ 
  weight: "400",
  subsets: ["latin"],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ragecore / Fashion Design & Styling',
  description: 'Avant-garde fashion designer and stylist creating original garments, experimental wardrobe design, and complete visual concepts.',
  generator: 'v0.app',
  keywords: ['fashion design', 'styling', 'wardrobe design', 'avant-garde', 'experimental fashion'],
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
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#141414',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${spaceGrotesk.variable} ${archivoBlack.variable} font-sans antialiased bg-background text-foreground`}>
        <LanguageProvider>
          <HtmlLangUpdater />
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
