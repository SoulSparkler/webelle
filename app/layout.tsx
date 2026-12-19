import type { Metadata } from 'next'
import { Anton, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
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
    default: 'WebElle | AI Agents & Automation for Small Businesses',
    template: '%s | WebElle',
  },
  description: 'Turn enquiries into next steps with WebElle’s custom AI agents, workflow automations and business tools. Explore Quote Chaser, Lead Desk and Inbox Copilot and request a project quote.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'WebElle | AI Agents & Automation for Small Businesses',
    description: 'Turn enquiries into next steps with WebElle’s custom AI agents, workflow automations and business tools. Explore Quote Chaser, Lead Desk and Inbox Copilot and request a project quote.',
    url: 'https://webelle.store',
    siteName: 'WebElle',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebElle | AI Agents & Automation for Small Businesses',
    description: 'Turn enquiries into next steps with WebElle’s custom AI agents, workflow automations and business tools. Explore Quote Chaser, Lead Desk and Inbox Copilot and request a project quote.',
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
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && <Script defer data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN} src="https://plausible.io/js/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  )
}
