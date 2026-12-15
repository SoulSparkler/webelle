"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const services = [
  ["Websites", "A booking page that answers guests’ questions before they enquire.", "bg-pink"],
  ["AI agents & automation", "A daily queue of researched leads and draft replies you approve before sending.", "bg-lavender"],
  ["Custom tools", "A dashboard that shows which quotes need a follow-up and which invoices have been paid.", "bg-mint"],
  ["Research & data", "A shortlist of potential distributors with sources, selection criteria and a reason to contact each one.", "bg-peach"],
  ["Branding & creative", "A visual direction, product mockups and launch copy for your next collection.", "bg-pink"],
] as const

export function HomePageClient() {
  const [service, setService] = useState<string>(services[0][0])
  const [goal, setGoal] = useState("")
  const [deadline, setDeadline] = useState("")
  const [status, setStatus] = useState("")
  const brief = [service, goal.trim(), deadline.trim() && "Target date — " + deadline.trim()].filter(Boolean).join("\n")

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
        <section className="max-w-7xl mx-auto px-5 pt-32 pb-20 md:pt-40 md:pb-28 text-center">
          <p className="mb-6 font-semibold text-sm tracking-widest uppercase">Independent digital studio · Dordogne, France</p>
          <h1 className="font-display text-[clamp(2.7rem,8vw,7.2rem)] uppercase tracking-tight leading-[1.06]">
            Websites that sell.<br />
            Tools that <span className="bg-pink px-2">save time.</span>
          </h1>
          <p className="max-w-2xl mx-auto mt-8 text-lg sm:text-xl leading-relaxed">
            WebElle builds websites, AI assistants and custom tools for small businesses.
            We also help you research new markets and launch products.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 font-semibold">
            <a href="#services" className="rounded-full bg-primary text-primary-foreground px-7 py-4">Explore services ↓</a>
            <a href="#brief" className="rounded-full border-2 border-primary px-7 py-4 hover:bg-lavender">Plan a project</a>
          </div>
        </section>
        <section id="services" className="scroll-mt-16 border-y bg-secondary">
          <div className="max-w-6xl mx-auto px-5 py-16">
            <h2 className="font-display text-4xl sm:text-6xl uppercase mb-7">What we can build</h2>
            <p className="mb-6">Choose an example to start your project brief.</p>
            {services.map(([title, example, color], i) => (
              <a key={title} href="#brief" onClick={() => { setService(title); setStatus("") }}
                 className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_3fr_auto] gap-x-5 gap-y-2 py-6 border-t border-black/20 items-center">
                <span className={color + " rounded-full px-3 py-1 font-semibold text-sm"}>0{i + 1}</span>
                <h3 className="font-bold text-xl sm:text-2xl group-hover:underline">{title}</h3>
                <p className="col-start-2 md:col-start-3">{example}</p>
                <span aria-hidden="true" className="row-start-1 col-start-3 md:col-start-4 text-2xl">↘</span>
              </a>
            ))}
          </div>
        </section>
        <section id="brief" className="scroll-mt-16 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-5 py-20">
          <div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase">Your project brief</h2>
            <p className="mt-5 leading-relaxed">What would you like to change in your business? Describe one task or result. We’ll agree on the scope, fee and timeline with you before work begins.</p>
            <p className="mt-4">Copy the brief into the conversation where you found WebElle. This page keeps your text in your browser and sends nothing.</p>
            <label className="block mt-6 font-semibold" htmlFor="preview">Preview</label>
            <textarea id="preview" className="w-full mt-2 p-4 bg-secondary rounded-xl" readOnly value={brief} rows={5} />
          </div>
          <div className="grid gap-3 content-start" onChange={() => setStatus("")}>
            <label htmlFor="service">Service</label>
            <select id="service" className="p-3 border rounded-xl w-full bg-white" value={service} onChange={e => setService(e.target.value)}>
              {services.map(([name]) => <option key={name}>{name}</option>)}
            </select>
            <label htmlFor="goal">What do you need?</label>
            <textarea id="goal" className="p-3 border rounded-xl w-full" rows={4} value={goal} onChange={e => setGoal(e.target.value)}
              placeholder="We spend two hours a day sorting booking requests. We need a way to spot urgent enquiries." />
            <label htmlFor="deadline">Target date (optional)</label>
            <input id="deadline" className="p-3 border rounded-xl w-full" value={deadline} onChange={e => setDeadline(e.target.value)} />
            <button type="button" disabled={!goal.trim()} className="rounded-full bg-primary text-primary-foreground font-semibold py-4 disabled:opacity-50" onClick={copyBrief}>Copy project brief</button>
            <p role="status">{status}</p>
          </div>
        </section>
        <div className="px-5 py-6 text-center text-sm border-t">Starting on your own? <a href="/kits" className="underline underline-offset-4">Browse the starter kits</a></div>
      </main>
      <Footer />
    </div>
  )
}
