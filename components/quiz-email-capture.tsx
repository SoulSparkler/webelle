"use client"

import Link from "next/link"
import { kitCatalog } from "@/lib/kits"
import { getResultPath } from "@/lib/site"
import type { BusinessType } from "@/lib/site"

export function QuizEmailCapture({ businessType }: { businessType: BusinessType }) {
  const kit = kitCatalog[businessType]
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center animate-fade-in">
      <div className="w-full max-w-2xl rounded-3xl border border-border bg-card p-8 sm:p-12 text-center">
        <h1 className="font-[var(--font-anton)] text-4xl sm:text-5xl uppercase tracking-tight mb-4">Get your match</h1>
        <p className="text-lg text-muted-foreground mb-8">We matched you with <span className="text-foreground font-semibold">{kit.name}</span>. View your recommendation and next steps, no email required.</p>
        <Link href={getResultPath(businessType)} className="inline-flex rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground">View my results</Link>
        <div className="mt-8"><Link href="/" className="text-muted-foreground hover:text-foreground">&larr; Back to home</Link></div>
      </div>
    </div>
  )
}
