import type { Metadata } from 'next'
import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Providers from '@/components/Providers'

export const metadata: Metadata = {
  title: { default: 'Mateo Pérez — Software Engineer', template: '%s — Mateo Pérez' },
  description: 'Software engineer in Quito building cloud data systems, analytics platforms, and useful digital products.',
  keywords: ['Software Engineer', 'AWS', 'Data Engineering', 'Cloud Architecture', 'Next.js', 'Quito'],
  authors: [{ name: 'Mateo Pérez' }],
  creator: 'Mateo Pérez',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Mateo Pérez — Software Engineer',
    description: 'Cloud data systems, analytics platforms, and digital products built from Quito, Ecuador.',
  },
  twitter: {
    card: 'summary',
    title: 'Mateo Pérez — Software Engineer',
    description: 'Cloud data systems, analytics platforms, and digital products.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
