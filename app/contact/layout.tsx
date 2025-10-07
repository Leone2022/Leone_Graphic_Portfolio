import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact - Leone | Graphic Designer',
  description: 'Get in touch with Leone for your next design project. Let\'s collaborate to create something amazing together.',
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}



