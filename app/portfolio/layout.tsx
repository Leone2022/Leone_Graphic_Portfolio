import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio - Leone | Graphic Designer',
  description: 'Explore my portfolio of creative design projects including flyers, branding, web design, packaging, and illustration work.',
}

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}



