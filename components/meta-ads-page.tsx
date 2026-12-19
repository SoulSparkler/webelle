import type { Metadata } from "next"
import Link from "next/link"
import { ArrowDownRight, ArrowRight, BarChart3, Check, Globe2, Megaphone, MousePointerClick, Tags } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { agencyEmail } from "@/lib/agency"
import { adsCopy, metaAdsPath } from "@/lib/meta-ads"
import { alternates, languages, type Lang } from "@/lib/use-cases-types"
import { LanguageLinks } from "@/components/resource-links"

const base = "https://webelle.store"
export function metaAdsMetadata(lang: Lang): Metadata {
 const t = adsCopy[lang]
 return {
   title: t.title, description: t.description,
   alternates: { canonical: metaAdsPath(lang), languages: alternates(metaAdsPath) },
   openGraph: { title: t.title, description: t.description, url: metaAdsPath(lang), type: "website", locale: lang === "nl" ? "nl_NL" : lang === "fr" ? "fr_FR" : "en_US" },
 }
}
const flowIcons = [Megaphone, Globe2, MousePointerClick, BarChart3]
const serviceIcons = [Megaphone, Tags, BarChart3]
const serviceColors = ["bg-pink", "bg-lavender", "bg-mint"]

export function MetaAdsPage({ lang }: { lang: Lang }) {
 const t = adsCopy[lang]
 const mail = "mailto:" + agencyEmail + "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(t.emailBody)
 const primary = "/?offer=meta-ads#brief"
 const paths = Object.fromEntries(languages.map(l => [l, metaAdsPath(l)])) as Record<Lang,string>
 const ld = { "@context": "https://schema.org", "@graph": [
   { "@type": "Service", name: t.title, description: t.description, url: base + metaAdsPath(lang),
     provider: { "@type": "Organization", name: "WebElle", url: base }, areaServed: ["Netherlands", "Belgium", "France"] },
   { "@type": "FAQPage", mainEntity: t.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
 ] }
 return <div className="min-h-screen bg-background">
  <Header currentView="meta-ads" />
  <main lang={lang}>
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g,"\\u003c") }}/>
   <section className="bg-lavender-light border-b border-black/15">
    <div className="max-w-6xl mx-auto px-5 pt-28 pb-14 md:pb-20">
     <LanguageLinks lang={lang} paths={paths}/>
     <div className="grid gap-10 mt-7 md:grid-cols-[1.05fr_.95fr] items-center">
      <div className="space-y-5">
       <p className="font-bold text-sm">Meta Ads · Meta Pixel · Google Tag Manager</p>
       <h1 className="font-display uppercase text-5xl sm:text-7xl xl:text-8xl leading-tight">{t.headline}</h1>
       <p className="text-xl max-w-xl leading-relaxed">{t.intro}</p>
       <p className="text-sm text-muted-foreground">{t.markets}</p>
       <div className="flex flex-wrap gap-3">
        <Link href={primary} className="rounded-full bg-black text-white font-bold px-6 py-3.5 inline-flex gap-2 items-center hover:bg-lavender hover:text-black">{t.action}<ArrowDownRight aria-hidden="true" size={18}/></Link>
        <a href={mail} className="rounded-full border border-black px-6 py-3.5 font-semibold hover:bg-white">{t.email}</a>
       </div>
      </div>
      <div className="border-2 border-black rounded-3xl bg-white p-5 sm:p-8">
       <h2 className="font-bold text-xl mb-5">{t.flowTitle}</h2>
       <div className="space-y-2">{t.flow.map((step,i)=>{const Icon=flowIcons[i];return <div key={step.title}>
        <div className={"rounded-2xl p-4 flex items-center gap-4 border border-black/20 "+["bg-pink-light","bg-lavender-light","bg-mint-light","bg-peach-light"][i]}>
         <Icon className="shrink-0" size={24} aria-hidden="true"/>
         <div><h3 className="font-bold">{step.title}</h3><p className="text-sm">{step.detail}</p></div>
        </div>{i<3&&<ArrowRight className="rotate-90 mx-auto my-2" size={18} aria-hidden="true"/>}</div>})}</div>
      </div>
     </div>
    </div>
   </section>
   <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
    <h2 className="font-display uppercase text-4xl sm:text-6xl mb-8">{t.servicesTitle}</h2>
    <div className="grid gap-5 md:grid-cols-3">{t.services.map((service,i)=>{const Icon=serviceIcons[i];return <article key={service.title} className={serviceColors[i]+" p-6 rounded-3xl border-2 border-black"}>
     <Icon size={34} aria-hidden="true"/><h3 className="font-bold text-2xl mt-5 mb-3">{service.title}</h3><p className="leading-relaxed">{service.description}</p>
     <ul className="space-y-3 mt-6">{service.items.map(item=><li key={item} className="border-t border-black/20 pt-3 flex gap-2 text-sm"><Check size={18} className="shrink-0" aria-hidden="true"/><span>{item}</span></li>)}</ul>
    </article>})}</div>
   </section>
   <section className="border-y border-black/15 bg-white">
    <div className="max-w-6xl mx-auto px-5 py-16">
     <h2 className="font-display uppercase text-4xl sm:text-6xl mb-8">{t.processTitle}</h2>
     <div className="grid gap-6 md:grid-cols-3">{t.process.map(step=><article key={step.title} className="border-t-2 border-black pt-5"><h3 className="text-xl font-bold mb-2">{step.title}</h3><p className="leading-relaxed">{step.detail}</p></article>)}</div>
    </div>
   </section>
   <section className="max-w-6xl mx-auto px-5 py-12 md:py-16">
    <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] items-start">
     <div className="bg-mint-light border border-black/20 rounded-3xl p-6 sm:p-8"><h2 className="font-bold text-2xl mb-4">{t.privacyTitle}</h2><p className="leading-relaxed">{t.privacy}</p></div>
     <div><h2 className="font-bold text-2xl mb-4">{t.faqTitle}</h2>{t.faq.map(item=><details key={item.q} className="border-b border-black/20 py-4"><summary className="font-semibold cursor-pointer">{item.q}</summary><p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p></details>)}</div>
    </div>
   </section>
   <section className="bg-pink-light border-t border-black/15">
    <div className="max-w-6xl mx-auto px-5 py-16 grid md:grid-cols-[1fr_auto] items-center gap-6">
     <div><h2 className="font-display uppercase text-4xl sm:text-6xl max-w-3xl">{t.briefTitle}</h2><p className="mt-4 max-w-2xl text-lg">{t.brief}</p><p className="mt-4 text-sm text-muted-foreground">{t.priceNote}</p></div>
     <div className="flex flex-col gap-3"><Link href={primary} className="bg-black text-white rounded-full text-center font-bold px-6 py-4 hover:bg-lavender hover:text-black">{t.action}</Link><a className="text-center underline font-semibold text-sm" href={mail}>{agencyEmail}</a></div>
    </div>
   </section>
  </main>
  <Footer/>
 </div>
}
