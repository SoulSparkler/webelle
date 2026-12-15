import type { Metadata } from 'next'
import { Anton, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const anton = Anton({ 
  weight: '400',
  subsets: ["latin"],
  variable: '--font-anton'
})

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://webelle.store'),
  title: {
    default: 'WebElle | Websites, AI Agents & Custom Tools',
    template: '%s | WebElle',
  },
  description: 'WebElle builds websites, AI assistants and custom tools for small businesses, with market research, branding and creative support.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'WebElle | Websites, AI Agents & Custom Tools',
    description: 'WebElle builds websites, AI assistants and custom tools for small businesses, with market research, branding and creative support.',
    url: 'https://webelle.store',
    siteName: 'WebElle',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebElle | Websites, AI Agents & Custom Tools',
    description: 'WebElle builds websites, AI assistants and custom tools for small businesses, with market research, branding and creative support.',
  },
  alternates: {
    canonical: 'https://webelle.store',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${anton.variable} ${dmSans.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
