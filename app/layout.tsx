import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://leone-chirodza.com'),
  title: 'Leone Chirodza - Graphic Designer Portfolio',
  description: 'Creative graphic designer specializing in branding, web design, and visual identity. Explore my portfolio of innovative design solutions.',
  keywords: ['graphic design', 'branding', 'web design', 'portfolio', 'creative', 'designer'],
  authors: [{ name: 'Leone Chirodza' }],
  robots: 'index, follow',
  openGraph: {
    title: 'Leone Chirodza - Graphic Designer Portfolio',
    description: 'Creative graphic designer specializing in branding, web design, and visual identity.',
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}



