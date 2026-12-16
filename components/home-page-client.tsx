"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

import { HeroSection } from "@/components/hero-section"
import { ArrowDownRight, ArrowRight, Inbox, Sparkles, Sheet, MessagesSquare, CalendarClock } from "lucide-react"

const services = [
  ["AI agents", "Give your team a first draft for every enquiry, with missing details flagged for review.", "bg-lavender"],
  ["Workflow automation", "Move new leads from your website to your CRM and schedule follow-ups when quotes go quiet.", "bg-pink"],
  ["Websites & booking flows", "Help visitors choose a service, check availability and book from their phone.", "bg-mint"],
  ["Custom tools", "See open quotes, overdue invoices and today’s next steps in one dashboard.", "bg-peach"],
  ["Research & data", "Find distributors in a new market with a sourced shortlist and clear selection criteria.", "bg-lavender"],
] as const

const packages = [
  {
    name: "Quote Chaser",
    type: "Follow-up agent",
    icon: CalendarClock,
    color: "bg-pink",
    description: "See which quotes have gone quiet. Get a personalised follow-up draft for each one, ready for your approval.",
    includes: ["One quote tracker", "Your follow-up schedule", "A daily list of drafts"],
    question: "Where do you keep quotes, and when do you normally follow up?",
  },
  {
    name: "Lead Desk",
    type: "Google Sheets tool",
    icon: Sheet,
    color: "bg-mint",
    description: "Keep every lead and next step in a spreadsheet your team can use without learning a new CRM.",
    includes: ["Custom sales stages", "Overdue reminders in the sheet", "A weekly pipeline overview"],
    question: "Where do leads come from, and which sales stages do you use?",
  },
  {
    name: "Inbox Copilot",
    type: "Enquiry agent",
    icon: MessagesSquare,
    color: "bg-lavender",
    description: "Turn incoming enquiries into clear next steps. Review replies written in your voice before anything goes out.",
    includes: ["One connected inbox", "Missing details flagged", "Replies based on your FAQs"],
    question: "Which inbox do you use, and what questions do you answer most often?",
  },
] as const

const examples = [
  {
    label: "New enquiry",
    message: "We’re looking for someone to landscape our back garden in May. Could you give us a price?",
    task: "Create a lead and request the details needed for an estimate.",
    reply: "Thanks for getting in touch! Could you send a few photos, the approximate size of the garden and your postcode? We can then advise on a site visit and pricing for May.",
  },
  {
    label: "Open quote",
    message: "Garden redesign · Quote #1042 · Sent 7 days ago · No reply recorded",
    task: "Flag the quote for follow-up and check for a recent reply before sending.",
    reply: "Hi Sam, did you get a chance to look over the garden redesign quote? If you’re weighing up the options, I’d be happy to break the work into stages.",
  },
  {
    label: "Booking change",
    message: "Any chance we could move Friday’s garden visit to Tuesday afternoon instead?",
    task: "Keep the original booking and ask the team to check Tuesday’s calendar.",
    reply: "Thanks for the heads-up. I’ll check Tuesday afternoon with the team. We’ll keep Friday’s visit in place until we’ve agreed on a new time.",
  },
]

function AgentDemo() {
  const [index, setIndex] = useState(0)
  const example = examples[index]
  return (
    <section id="demo" className="scroll-mt-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <p className="text-pink text-sm font-bold uppercase tracking-widest">Interactive demo / Landscaping</p>
        <h2 className="mt-4 font-display text-5xl md:text-7xl uppercase">Meet your inbox agent.</h2>
        <p className="mt-5 text-lg text-white/80">Choose a sample scenario to see what the agent would prepare for your approval.</p>
        <div className="flex flex-wrap gap-2 mt-8 mb-6">
          {examples.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={i === index} onClick={() => setIndex(i)}
              className="rounded-full px-4 py-2 border border-white/50 font-semibold cursor-pointer hover:border-white aria-pressed:bg-lavender aria-pressed:text-black">
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="grid md:grid-cols-[2fr_auto_3fr] gap-4 text-black">
          <div className="bg-white rounded-3xl p-6 md:p-9">
            <h3 className="flex items-center gap-2 font-bold"><Inbox aria-hidden="true" /> Incoming</h3>
            <p className="mt-6 text-xl md:text-2xl">{example.message}</p>
          </div>
          <ArrowRight className="text-pink self-center justify-self-center rotate-90 md:rotate-0" size={32} aria-hidden="true" />
          <div className="bg-lavender rounded-3xl p-6 md:p-9">
            <h3 className="flex items-center gap-2 font-bold"><Sparkles aria-hidden="true" /> Agent’s next step</h3>
            <p className="mt-3 text-lg">{example.task}</p>
            <div className="mt-6 bg-white rounded-2xl p-5">
              <p className="font-bold text-sm mb-2">Draft for review</p>
              <p>{example.reply}</p>
            </div>
          </div>
        </div>
        <p className="mt-5 text-sm text-white/70">Illustrative drafts only. This demo uses sample data and sends no messages.</p>
      </div>
    </section>
  )
}

export function HomePageClient() {
  const [service, setService] = useState<string>(services[0][0])
  const [goal, setGoal] = useState("")
  const [deadline, setDeadline] = useState("")
  const [status, setStatus] = useState("")
  const selected = packages.find(item => item.name === service)
  const brief = [selected ? "I'd like a quote for " + selected.name + " (" + selected.type + ")." : service, goal.trim() && (selected ? "Notes — " : "") + goal.trim(), deadline.trim() && "Target date — " + deadline.trim()].filter(Boolean).join("\n")

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setStatus("Copied. Paste your brief into your conversation with WebElle.")
    } catch {
      setStatus("Select the text in the preview and copy it manually.")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentView="home" />
      <main>
        <HeroSection />
        <section id="products" className="scroll-mt-16 max-w-6xl mx-auto px-5 py-20 md:py-24">
          <h2 className="font-display uppercase text-5xl md:text-7xl text-balance">Your own agents & tools</h2>
          <p className="mt-5 text-lg max-w-2xl">Pick a starting point. We customise it for your business and quote the setup fee and any ongoing software costs before you commit.</p>
          <div className="mt-9 grid lg:grid-cols-3 gap-5">
            {packages.map(({ name, type, color, icon: Icon, description, includes }) => (
              <article key={name} className={color + " flex flex-col rounded-3xl border-2 border-black p-6 sm:p-8"}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold uppercase tracking-wider text-xs">{type}</span>
                  <Icon aria-hidden="true" size={32} strokeWidth={1.7} />
                </div>
                <h3 className="font-display uppercase mt-7 text-4xl">{name}</h3>
                <p className="mt-4 leading-relaxed">{description}</p>
                <ul className="mt-6 mb-8 text-sm font-semibold">
                  {includes.map(feature => <li key={feature} className="border-t border-black/25 py-3">{feature}</li>)}
                </ul>
                <a href="#brief" onClick={() => { setService(name); setStatus("") }}
                  aria-label={"Prepare a quote request for " + name}
                  className="mt-auto flex items-center justify-between gap-2 rounded-full bg-black text-white font-bold px-5 py-4 hover:bg-white hover:text-black">
                  Prepare a quote request <ArrowDownRight aria-hidden="true" size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>
        <AgentDemo />
        <section id="services" className="scroll-mt-16 border-y bg-white">
          <div className="max-w-6xl mx-auto px-5 py-16">
            <h2 className="font-display text-4xl sm:text-6xl uppercase mb-7">What we build</h2>
            <p className="mb-6">Select a service to add it to your project brief.</p>
            {services.map(([title, example, color], i) => (
              <a key={title} href="#brief" onClick={() => { setService(title); setStatus("") }}
                 className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_3fr_auto] gap-x-5 gap-y-2 py-6 border-t border-black/20 items-center">
                <span className={color + " rounded-full px-3 py-1 font-semibold text-sm"}>0{i + 1}</span>
                <h3 className="font-bold text-xl sm:text-2xl group-hover:underline">{title}</h3>
                <p className="col-start-2 md:col-start-3">{example}</p>
                <span aria-hidden="true" className="row-start-1 col-start-3 md:col-start-4 "><ArrowDownRight /></span>
              </a>
            ))}
          </div>
        </section>
        <div className="bg-pink-light">
        <section id="brief" className="scroll-mt-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-5 py-20">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase">{selected ? selected.name + " quote request" : "Your project brief"}</h2>
            <p className="mt-5 leading-relaxed">What would you like to change in your business? Describe one task or result. We’ll agree on the scope, fee and timeline with you before work begins.</p>
            <p className="mt-4">Paste your brief into your conversation with WebElle. Your text stays in this browser until you share it.</p>
            <label className="block mt-6 font-semibold" htmlFor="preview">Preview</label>
            <textarea id="preview" className="w-full mt-2 p-4 bg-white rounded-xl" readOnly value={brief} rows={5} />
          </div>
          <div className="grid gap-3 content-start" onChange={() => setStatus("")}>
            <label htmlFor="service">Service</label>
            <select id="service" className="p-3 border border-black/30 rounded-xl w-full bg-white" value={service} onChange={e => setService(e.target.value)}>
              <optgroup label="Made to order">
                {packages.map(({ name }) => <option key={name}>{name}</option>)}
              </optgroup>
              <optgroup label="Custom projects">
                {services.map(([name]) => <option key={name}>{name}</option>)}
              </optgroup>
            </select>
            <label htmlFor="goal">{selected?.question ?? "What do you need?"}</label>
            <textarea id="goal" className="p-3 border border-black/30 rounded-xl w-full bg-white" rows={4} value={goal} onChange={e => setGoal(e.target.value)}
              placeholder={selected ? "A few details about your current setup…" : "We spend two hours a day sorting booking requests."} />
            <label htmlFor="deadline">Target date (optional)</label>
            <input id="deadline" className="p-3 border border-black/30 rounded-xl w-full bg-white" value={deadline} onChange={e => setDeadline(e.target.value)} />
            <button type="button" disabled={!goal.trim() && !selected} className="rounded-full bg-primary text-primary-foreground font-semibold py-4 cursor-pointer disabled:cursor-default disabled:opacity-50" onClick={copyBrief}>{selected ? "Copy quote request" : "Copy project brief"}</button>
            <p role="status">{status}</p>
          </div>
        </section>
        </div>
        <div className="px-5 py-6 text-center text-sm border-t">Starting on your own? <a href="/kits" className="underline underline-offset-4">Browse the starter kits</a></div>
      </main>
      <Footer />
    </div>
  )
}
