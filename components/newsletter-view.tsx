"use client"

import { agencyEmail } from "@/lib/agency"
import { newsletterEmailDraft } from "@/lib/intake"
import type { ViewType } from "@/lib/site"

interface NewsletterViewProps {
  navigateTo: (view: ViewType) => void
}

export function NewsletterView({ navigateTo }: NewsletterViewProps) {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center animate-fade-in">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-[var(--font-anton)] text-6xl sm:text-7xl lg:text-8xl uppercase tracking-tight mb-6">The Starter</h1>
        <p className="text-xl sm:text-2xl mb-8"><span className="bg-pink px-2 py-1 rounded">Business ideas and practical launch tips</span></p>
        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">Online newsletter signups are paused. If you would like to hear when updates return, send a request to WebElle by email.</p>
        <a href={newsletterEmailDraft} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-lavender hover:text-black">Request updates by email</a>
        <p className="mt-4 text-sm">Opens a draft to <a className="underline" href={"mailto:" + agencyEmail}>{agencyEmail}</a>. You decide whether to send it.</p>
        <button onClick={() => navigateTo("home")} className="mt-12 block mx-auto text-muted-foreground hover:text-foreground">&larr; Back to home</button>
      </div>
    </div>
  )
}
