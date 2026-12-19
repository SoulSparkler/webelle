"use client"

import { useEffect, useState, type FormEvent } from "react"
import { track } from "@vercel/analytics"
import { agencyEmail, type AgencyOffer, type IntakeSource } from "@/lib/agency"
import { intakeSchema, projectEmailDraft } from "@/lib/intake"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

import { HeroSection, ElleMark } from "@/components/hero-section"
import { ArrowDownRight, ArrowRight, Inbox, Sparkles, Sheet, MessagesSquare, CalendarClock } from "lucide-react"

function record(event: string, offer: AgencyOffer, source: IntakeSource) {
  try { track(event, { offer, source }) } catch { /* analytics must not affect intake */ }
}

const services = [
  ["AI agents", "Give your team a first draft for every enquiry, with missing details flagged for review.", "bg-lavender"],
  ["Workflow automation", "Move new leads from your website to your CRM and schedule follow-ups when quotes go quiet.", "bg-pink"],
  ["Websites & booking flows", "Help visitors choose a service, check availability and book from their phone.", "bg-mint"],
  ["Custom tools", "See open quotes, overdue invoices and today’s next steps in one dashboard.", "bg-peach"],
  ["Research & data", "Find distributors in a new market with a sourced shortlist and clear selection criteria.", "bg-lavender"],
  ["Meta Ads & tracking", "Run Facebook and Instagram campaigns and measure enquiries, bookings or purchases with tested conversion tracking.", "bg-pink"],
] as const

const packages = [
  {
    name: "Quote Chaser",
    outcome: "For service businesses sending estimates",
    scope: "One tracker, one reminder cadence, one approval queue.",
    type: "Follow-up agent",
    icon: CalendarClock,
    color: "bg-pink",
    description: "See which quotes have gone quiet. Get a personalised follow-up draft for each one, ready for your approval.",
    includes: ["One quote tracker", "Your follow-up schedule", "A daily list of drafts"],
    question: "Where do you keep quotes, and when do you normally follow up?",
    placeholder: "We send around 15 quotes a month and forget to follow up…",
  },
  {
    name: "Lead Desk",
    outcome: "For teams losing track of enquiries",
    scope: "One shared tracker, your sales stages and a weekly view.",
    type: "Google Sheets tool",
    icon: Sheet,
    color: "bg-mint",
    description: "Keep every lead and next step in a spreadsheet your team can use without learning a new CRM.",
    includes: ["Custom sales stages", "Overdue reminders in the sheet", "A weekly pipeline overview"],
    question: "Where do leads come from, and which sales stages do you use?",
    placeholder: "Leads come through email and our website. We track them in a spreadsheet…",
  },
  {
    name: "Inbox Copilot",
    outcome: "For businesses answering repetitive emails",
    scope: "One inbox, your FAQs and a draft-only review step.",
    type: "Enquiry agent",
    icon: MessagesSquare,
    color: "bg-lavender",
    description: "Turn incoming enquiries into clear next steps. Review replies written in your voice before anything goes out.",
    includes: ["One connected inbox", "Missing details flagged", "Replies based on your FAQs"],
    question: "Which inbox do you use, and what questions do you answer most often?",
    placeholder: "We get a lot of emails asking about availability and pricing…",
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

function AgentDemo({ onPlan }: { onPlan: () => void }) {
  const [index, setIndex] = useState(1)
  const example = examples[index]
  return (
    <section id="demo" className="scroll-mt-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-5 py-20 md:py-28">
        <p className="text-pink text-sm font-bold uppercase tracking-widest">Interactive demo / Landscaping</p>
        <h2 className="mt-4 font-display text-5xl md:text-7xl uppercase">From quote to follow-up.</h2>
        <p className="mt-5 text-lg text-white/80">See how an agent turns a forgotten quote or new enquiry into a next step for your approval.</p>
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
        <a href="#brief" onClick={onPlan} className="mt-6 inline-flex items-center gap-3 rounded-full bg-lavender px-6 py-3 font-bold text-black hover:bg-white">Ask about Quote Chaser <ArrowDownRight aria-hidden="true" size={18} /></a>
      </div>
    </section>
  )
}

function guidedReply(brief: string, step: number) {
  const sheets = /google sheets|spreadsheet/i.test(brief)
  const suggestions = [
    [/quote|estimate|follow.up|devis/i, "Quote Chaser", "Flag unanswered quotes after a set interval and draft a reminder for your approval.", "How many days should we wait before the first reminder?"],
    [/inbox|email|faq|enquir/i, "Inbox Copilot", "Start with one common enquiry. Use your FAQ to draft a reply and flag missing information before you review it.", "Which question do customers ask most often?"],
    [/lead|pipeline|crm|sheet/i, "Lead Desk", "Give each lead an owner, a stage and a next action date. Show overdue actions in a separate view.", "What are the stages from first contact to a sale?"],
    [/website|booking|appointment/i, "a booking flow", "Map the shortest path from choosing a service to requesting an available slot.", "Where do you manage availability today?"],
    [/research|data|supplier/i, "a research shortlist", "Start with a small sample and a source for each entry, then check it against your criteria.", "Which market should we cover first?"],
    [/.*/, "a custom workflow", "Choose a recurring task. Start by drafting its output for human approval.", "Which tools do you use for this task?"],
  ] as const
  const [, name, action, question] = suggestions.find(([pattern]) => pattern.test(brief))!
  return [
    "I’d start with " + name + ". " + (sheets ? "Keep your existing spreadsheet. " : "") + action + " " + question,
    "I’ve added your answer to the brief. Roughly how many items do you handle each week?",
    "Let’s define a small test for " + name + ". What result would make the first week a success?",
    "Your brief now includes your answers. Open the email draft to discuss " + name + " and confirm pricing.",
  ][step]
}

type Turn = { question: string, reply: string }

function ProjectAgent({ brief, ready, onUpdate }: {
  brief: string, ready: boolean, onUpdate: (notes: string) => void
}) {
  const [turns, setTurns] = useState<Turn[]>([])
  const [answer, setAnswer] = useState("")
  const [guided, setGuided] = useState(false)
  const [busy, setBusy] = useState(false)

  const first = !turns.length

  async function ask() {
    if (busy || !ready || (!first && !answer.trim())) return
    const question = first ? "Suggest a first step for this project in the language of my brief." : answer.trim()
    setBusy(true)

    function addGuidedReply() {
      setGuided(true)
      const next = [...turns, { question, reply: guidedReply(brief, turns.length) }]
      setTurns(next)
      onUpdate(next.slice(1).map(t => t.question).join("\n"))
      setAnswer("")
    }
    try {
      if (guided) return addGuidedReply()
      const result = await fetch("/api/project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief, turns, question }),
        signal: AbortSignal.timeout(30000),
      })
      if (!result.ok) throw new Error()
      const { reply } = await result.json()
      if (!reply) throw new Error()
      const next = [...turns, { question, reply }]
      setTurns(next)
      onUpdate(next.slice(1).map(t => t.question).join("\n"))
      setAnswer("")
    } catch {
      addGuidedReply()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl border-2 border-black p-5 grid gap-4 min-w-0">
      <h3 className="font-bold flex items-center gap-2"><ElleMark avatar /> Elle · AI project adviser</h3>
      <p className="text-sm">Ask me for a first step. I’ll reply here. Your brief and chat go to OpenRouter and its AI provider when you ask. Leave out personal or confidential details.</p>
      {guided && <p className="text-sm font-bold">AI unavailable · Guided questions are active for this brief.</p>}
      <div aria-live="polite" className="grid gap-3 empty:hidden min-w-0">
        {turns.map((turn, i) => <div key={i} className="grid gap-3 whitespace-pre-wrap [overflow-wrap:anywhere]">
          {i > 0 && <p className="ml-5 bg-pink-light p-3 rounded-xl"><strong>You</strong><br />{turn.question}</p>}
          <p className="mr-3 bg-lavender-light p-3 rounded-xl"><strong>Elle</strong><br />{turn.reply}</p>
        </div>)}
        {busy && <p>Elle is reviewing your brief…</p>}

      </div>
      {turns.length < 4 ? <>
        {!first && <textarea aria-label="Reply to Elle" rows={2} placeholder="Reply to Elle…" maxLength={700}
          className="p-3 w-full rounded-xl border border-black/30" disabled={busy} value={answer} onChange={e => setAnswer(e.target.value)} />}
        <button type="button" onClick={ask} disabled={busy || !ready || (!first && !answer.trim())}
          className="rounded-full bg-lavender border-2 border-black font-bold py-3 cursor-pointer disabled:opacity-50 disabled:cursor-default hover:bg-mint">
          {busy ? "Thinking…" : first ? "Ask Elle" : "Send reply"}
        </button>
        {!ready && <p className="text-sm">Add your project details above to start.</p>}
      </> : <p>Your answers are in the brief. Open your email draft when you’re ready.</p>}
    </div>
  )
}

export function HomePageClient() {
  const [service, setService] = useState<AgencyOffer>("Quote Chaser")
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("offer") === "meta-ads") setService("Meta Ads & tracking")
  }, [])
  const [source, setSource] = useState<IntakeSource>("direct")
  const [goal, setGoal] = useState("")
  const [deadline, setDeadline] = useState("")
  const [tools, setTools] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [error, setError] = useState("")
  const [showBrief, setShowBrief] = useState(false)
  const [status, setStatus] = useState("")
  const selected = packages.find(item => item.name === service)
  const [notes, setNotes] = useState({ source: "", text: "" })
  const initialBrief = [selected ? "I'd like a quote for " + selected.name + " (" + selected.type + ")." : service, goal.trim() && (selected ? "Notes — " : "") + goal.trim(), tools.trim() && "Current tools — " + tools.trim(), deadline.trim() && "Target date — " + deadline.trim()].filter(Boolean).join("\n")

  const context = notes.source === initialBrief ? notes.text : ""
  const fields = { offer: service, goal, tools, deadline, notes: context, email, company }
  const draft = projectEmailDraft(fields)
  const brief = draft.body

  function plan(offer: AgencyOffer, where: IntakeSource) {
    setSource(where)
    setService(offer)
    if (offer !== service) setNotes({ source: "", text: "" })
    setStatus("")
    setError("")
    record("agency_quote_cta", offer, where)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setStatus("")
    if (!intakeSchema.safeParse(fields).success) {
      setError("Please describe your project in at least 10 characters and check your reply email if you entered one.")
      return
    }
    if (draft.needsCopy) {
      setShowBrief(true)
      setStatus("Your brief is long. Copy the full text below and paste it into the email draft.")
      return
    }
    record("agency_email_draft", service, source)
    setShowBrief(true)
    setStatus("Your email app can open the draft. Review it and press Send there. Nothing has been sent yet.")
    window.location.href = draft.href
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief)
      setStatus("Copied. Paste the full brief into your email to WebElle.")
    } catch {
      setStatus("Select the text in the preview and copy it manually.")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentView="home" onPlan={() => plan(service, "navigation")} />
      <main>
        <HeroSection onPlan={() => plan("Quote Chaser", "hero")} />
        <section id="products" className="scroll-mt-16 max-w-6xl mx-auto px-5 py-20 md:py-24">
          <h2 className="font-display uppercase text-5xl md:text-7xl text-balance">Your own agents & tools</h2>
          <p className="mt-5 text-lg max-w-2xl">Start with one repeatable job. We build a working solution around your tools and confirm the scope, setup fee and ongoing costs before you commit.</p>
          <div className="mt-9 grid lg:grid-cols-3 gap-5">
            {packages.map(({ name, type, color, icon: Icon, description, includes, outcome, scope }) => (
              <article key={name} id={name.toLowerCase().replaceAll(" ", "-")} className={color + " scroll-mt-24 flex flex-col rounded-3xl border-2 border-black p-6 sm:p-8"}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold uppercase tracking-wider text-xs">{type}</span>
                  <Icon aria-hidden="true" size={32} strokeWidth={1.7} />
                </div>
                <h3 className="font-display uppercase mt-7 text-4xl">{name}</h3>
                <p className="mt-3 font-bold">{outcome}</p>
                <p className="mt-3 leading-relaxed">{description}</p>
                <p className="mt-3 text-sm">{scope}</p>
                <ul className="mt-6 mb-8 text-sm font-semibold">
                  {includes.map(feature => <li key={feature} className="border-t border-black/25 py-3">{feature}</li>)}
                </ul>
                <a href="#brief" onClick={() => plan(name, "offer")}
                  aria-label={"Prepare a quote request for " + name}
                  className="mt-auto flex items-center justify-between gap-2 rounded-full bg-black text-white font-bold px-5 py-4 hover:bg-white hover:text-black">
                  Request a quote <ArrowDownRight aria-hidden="true" size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>
        <AgentDemo onPlan={() => plan("Quote Chaser", "demo")} />
        <section id="services" className="scroll-mt-16 border-y bg-white">
          <div className="max-w-6xl mx-auto px-5 py-16">
            <h2 className="font-display text-4xl sm:text-6xl uppercase mb-7">What we do</h2>
            <p className="mb-6">Choose a service to learn more or add it to your project brief.</p>
            {services.map(([title, example, color]) => (
              <a key={title} href={title === "Meta Ads & tracking" ? "/meta-ads" : "#brief"} onClick={title === "Meta Ads & tracking" ? undefined : () => plan(title, "service")}
                 className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_3fr_auto] gap-x-5 gap-y-2 py-6 border-t border-black/20 items-center">
                <span aria-hidden="true" className={color + " rounded-full size-4 border border-black"} />
                <h3 className="font-bold text-xl sm:text-2xl group-hover:underline">{title}</h3>
                <p className="col-start-2 md:col-start-3">{example}</p>
                <span aria-hidden="true" className="row-start-1 col-start-3 md:col-start-4 "><ArrowDownRight /></span>
              </a>
            ))}
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-5 py-16">
          <h2 className="font-display uppercase text-4xl sm:text-6xl">Start small. Make it work.</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              ["Tell us what gets in the way", "Share a real task and the tools you already use. No technical brief needed."],
              ["Agree on a focused pilot", "We’ll review the fit and confirm the deliverables, setup fee, running costs and timeline in a human-reviewed proposal."],
              ["Test together", "Start with sample data, check the outputs against your criteria and keep control of live customer actions."],
            ].map(([title, detail]) => <div key={title} className="border-t-2 border-black pt-5"><h3 className="font-bold text-xl">{title}</h3><p className="mt-2 leading-relaxed">{detail}</p></div>)}
          </div>
        </section>
        <div className="bg-pink-light">
          <section id="brief" className="scroll-mt-16 max-w-6xl mx-auto grid md:grid-cols-[.8fr_1.2fr] gap-10 px-5 py-16 md:py-20">
            <div>
              <h2 className="font-display text-4xl sm:text-6xl uppercase">{selected ? selected.name + " quote request" : "Tell us about your project"}</h2>
              <p className="mt-5 text-lg leading-relaxed">Let’s make one part of your business easier. Request a quote with no commitment. A member of WebElle will review your brief and discuss fit, pricing and next steps with you.</p>
              {selected && <div className="mt-6 rounded-2xl bg-white border border-black/20 p-5"><p className="font-bold">Suggested first project</p><p className="mt-2">{selected.scope}</p></div>}
              <p className="mt-6 text-sm">Or write directly to <a href={"mailto:" + agencyEmail} className="underline font-semibold">{agencyEmail}</a>.</p>
              <p className="mt-4 text-sm">No automatic purchase, booking or customer messages. You approve the scope before work begins.</p>
            </div>
            <form onSubmit={submit} className="bg-white rounded-3xl border-2 border-black p-5 sm:p-8 min-w-0">
              <fieldset className="grid gap-3 min-w-0">
                <label htmlFor="service" className="font-bold">What would you like to build?</label>
                <select id="service" className="p-3 border border-black/30 rounded-xl w-full bg-white" value={service} onChange={e => { setService(e.target.value as AgencyOffer); setNotes({ source: "", text: "" }); setError(""); setStatus("") }}>
                  <optgroup label="Agents & tools">{packages.map(({ name }) => <option key={name}>{name}</option>)}</optgroup>
                  <optgroup label="Custom projects">{services.map(([name]) => <option key={name}>{name}</option>)}</optgroup>
                </select>
                <label htmlFor="goal" className="font-bold">{selected?.question ?? (service === "Meta Ads & tracking" ? "What do you want to achieve with ads or tracking?" : "What task would you like to improve?")}</label>
                <textarea id="goal" required minLength={10} maxLength={1500} className="p-3 border border-black/30 rounded-xl w-full bg-white" rows={4} value={goal}
                  onChange={e => { setGoal(e.target.value); setNotes({ source: "", text: "" }); setError(""); setStatus("") }} placeholder={selected?.placeholder ?? (service === "Meta Ads & tracking" ? "Website, campaign goal, existing tracking and indicative ad budget…" : "We spend two hours a day sorting booking requests…")} />
                <label htmlFor="tools" className="font-semibold">Tools you use (optional)</label>
                <input id="tools" maxLength={250} className="p-3 border border-black/30 rounded-xl w-full bg-white" value={tools} onChange={e => { setTools(e.target.value); setNotes({ source: "", text: "" }); setError(""); setStatus("") }} placeholder="Gmail, Google Sheets, CRM…" />
                <label htmlFor="deadline" className="font-semibold">Target date (optional)</label>
                <input id="deadline" maxLength={100} className="p-3 border border-black/30 rounded-xl w-full bg-white" value={deadline} onChange={e => { setDeadline(e.target.value); setNotes({ source: "", text: "" }); setError(""); setStatus("") }} placeholder="e.g. January, or flexible" />
                <details className="rounded-xl border border-black/20 p-3 my-2">
                  <summary className="cursor-pointer font-bold">Need help shaping your project? Ask Elle (optional)</summary>
                  <div className="mt-3"><ProjectAgent key={initialBrief} brief={initialBrief} ready={goal.trim().length >= 10}
                    onUpdate={text => setNotes({ source: initialBrief, text })} /></div>
                </details>
                <label htmlFor="company" className="font-semibold">Business name (optional)</label>
                <input id="company" autoComplete="organization" maxLength={120} className="p-3 border border-black/30 rounded-xl w-full bg-white" value={company} onChange={e => setCompany(e.target.value)} />
                <label htmlFor="email" className="font-semibold">Preferred reply email (optional)</label>
                <input id="email" type="email" autoComplete="email" maxLength={254} className="p-3 border border-black/30 rounded-xl w-full bg-white" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@business.com" />
                <p className="text-sm mt-2">Your email app opens a draft addressed to {agencyEmail}. We only receive it when you choose to send it. Leave out passwords, customer details and other confidential data.</p>
                <button type="submit" className="rounded-full bg-black text-white hover:bg-lavender hover:text-black font-bold py-4 cursor-pointer">Prepare email brief</button>
              </fieldset>
              {error && <p role="alert" className="mt-4 rounded-xl bg-peach-light p-3 text-sm font-semibold">{error}</p>}
              {status && <p role="status" className="mt-4 text-sm">{status}</p>}
              <details className="mt-4 text-sm" open={showBrief} onToggle={e => setShowBrief(e.currentTarget.open)}>
                <summary className="cursor-pointer font-semibold">Preview or copy your brief</summary>
                <label className="block mt-3 font-semibold" htmlFor="preview">Your brief</label>
                <textarea id="preview" className="w-full mt-2 p-3 rounded-xl border border-black/20" readOnly value={brief} rows={5} />
                <div className="flex flex-wrap gap-3 mt-2">
                  <button type="button" onClick={copyBrief} className="underline font-semibold">Copy full brief</button>
                  <a href={draft.href} onClick={e => {
                    if (!intakeSchema.safeParse(fields).success) { e.preventDefault(); setError("Please describe your project and check your reply email."); return }
                    record("agency_email_draft", service, source)
                    if (draft.needsCopy) setStatus("Paste the copied full brief into the email before sending.")
                    else setStatus("Review your draft and press Send in your email app.")
                  }} className="rounded-full bg-lavender font-bold px-4 py-2">{draft.needsCopy ? "Open short email draft" : "Open email draft"}</a>
                </div>
                {draft.needsCopy && <p className="mt-2">This brief is too long to reliably prefill. Copy the full brief, then open the short draft and paste it in.</p>}
              </details>
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
