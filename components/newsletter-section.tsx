import { newsletterEmailDraft } from "@/lib/intake"

export function NewsletterSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-pink">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-[var(--font-anton)] text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight mb-4">Not ready yet?</h2>
        <p className="text-lg text-foreground/80 mb-8 max-w-xl mx-auto">Online newsletter signups are paused. Ask to hear when updates return.</p>
        <a href={newsletterEmailDraft} className="inline-flex bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold">Request updates by email</a>
      </div>
    </section>
  )
}
