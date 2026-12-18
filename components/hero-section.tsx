import { ArrowUpRight, Play } from "lucide-react"

const capabilities = ["AI agents", "Workflow automation", "Web design", "Custom tools", "Market research"]

export function ElleMark({ avatar = false }: { avatar?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={avatar ? "size-9 shrink-0" : "w-[1em] mx-[.055em] overflow-visible"}>
      <g className={avatar ? "origin-center motion-safe:animate-[spin_12s_linear_infinite]" : "origin-center motion-safe:animate-[spin_48s_linear_infinite]"}>
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="39" ry="97" fill="var(--lavender)"
            stroke="black" strokeWidth="2" transform={`rotate(${i * 18} 100 100)`} />
        ))}
      </g>
      <g transform="rotate(-12 100 100)">
        <circle cx="100" cy="100" r="52" />
        <rect x="77" y="78" width="14" height="41" rx="7" fill="white" />
        <rect x="109" y="78" width="14" height="41" rx="7" fill="white" />
      </g>
    </svg>
  )
}

export function HeroSection({ onPlan }: { onPlan: () => void }) {
  return (
    <section className="flex flex-col pt-16 min-h-[min(100svh,960px)]">
      <div className="flex-1 flex flex-col items-center justify-center text-center px-5 py-14 md:py-18">
        <div className="flex flex-col items-center gap-8 md:gap-10">
          <span className="flex items-center gap-3 uppercase text-xs sm:text-sm font-bold tracking-[.17em]">
            <span className="size-3 rounded-full bg-mint border border-black" />
            Independent AI agency
          </span>
          <span aria-label="WebElle" className="flex items-center font-display uppercase text-[min(20vw,14rem)] tracking-[-.035em] leading-none">
            Web<ElleMark />Elle
          </span>
        </div>
        <h1 className="mt-8 md:mt-10 max-w-[22em] text-3xl sm:text-4xl lg:text-5xl font-display uppercase text-balance leading-tight">Stop losing leads to busywork.</h1>
        <p className="mt-4 max-w-[32em] text-lg sm:text-xl lg:text-2xl leading-[1.65] text-balance">
          We build <span className="bg-pink px-1.5 rounded whitespace-nowrap">AI agents</span> that prepare follow-ups for your approval,{" "}
          <span className="bg-lavender px-1.5 rounded">automations</span> that keep your tools in sync and{" "}
          <span className="bg-mint px-1.5 rounded">websites</span> that make it easier for customers to book.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3 sm:gap-4 font-bold">
          <a href="#brief" onClick={onPlan} className="inline-flex items-center gap-4 rounded-full bg-black text-white px-7 py-4 transition-colors hover:bg-lavender hover:text-black">
            Request a project quote <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <a href="#demo" className="inline-flex items-center gap-3 rounded-full border-2 border-black px-7 py-4 hover:bg-pink transition-colors">
            <Play size={16} fill="currentColor" aria-hidden="true" /> See a follow-up demo
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="bg-pink border-y-2 border-black overflow-hidden">
        <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1].map(n => (
            <div key={n} className="flex items-center">
              {[...capabilities, ...capabilities].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-8 pl-8 py-4 uppercase font-bold text-lg tracking-tight">
                  {item} <span className="text-2xl">✳︎</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
