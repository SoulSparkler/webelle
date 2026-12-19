"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsletterBox } from "@/components/newsletter-box"

export default function NewsletterPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header currentView="newsletter" />
      <main>
        <div className="max-w-3xl mx-auto pt-28 pb-16 px-5"><NewsletterBox lang="en" /></div>
      </main>
      <Footer />
    </div>
  )
}
