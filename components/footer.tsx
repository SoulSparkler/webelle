"use client"

export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[var(--font-anton)] text-xl tracking-tight uppercase">
          WebElle
        </span>
        <p className="text-sm text-muted-foreground text-center">
          © 2026 WebElle · Independent AI agency
        </p>
        <div className="flex gap-4 flex-wrap justify-center text-sm">
          <a className="underline underline-offset-4" href="mailto:hello@webelle.store">Contact</a>
          <a className="underline underline-offset-4" href="/kits">Starter kits</a>
          <a className="underline underline-offset-4" href="/quiz">Business quiz</a>
          <a className="underline underline-offset-4" href="/meta-ads">Meta Ads &amp; tracking</a>
          <a className="underline underline-offset-4" href="/use-cases">Use Cases</a>
          <a className="underline underline-offset-4" href="/tools/follow-up-generator">Free Tool</a>
          <a className="underline underline-offset-4" href="/newsletter">Newsletter</a>
        </div>
      </div>
    </footer>
  )
}
