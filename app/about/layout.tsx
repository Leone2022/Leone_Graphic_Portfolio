import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About - Leone | Graphic Designer',
  description: 'Learn more about Leone, a passionate graphic designer with 5+ years of experience in branding, web design, and visual storytelling.',
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}



