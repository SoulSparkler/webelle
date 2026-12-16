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
    default: 'WebElle | AI Agency for Small Businesses',
    template: '%s | WebElle',
  },
  description: 'WebElle is an independent AI agency building custom AI agents, workflow automations and websites for small businesses. Explore an example and plan your project.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'WebElle | AI Agency for Small Businesses',
    description: 'WebElle is an independent AI agency building custom AI agents, workflow automations and websites for small businesses. Explore an example and plan your project.',
    url: 'https://webelle.store',
    siteName: 'WebElle',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebElle | AI Agency for Small Businesses',
    description: 'WebElle is an independent AI agency building custom AI agents, workflow automations and websites for small businesses. Explore an example and plan your project.',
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
