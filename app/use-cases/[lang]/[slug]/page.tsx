import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResourceShell } from '@/components/resource-shell'
import { LanguageLinks,ResourceCTA } from '@/components/resource-links'
import { NewsletterBox } from '@/components/newsletter-box'
import { alternates,casePath,isLang,languages,offers,toolPath,type Lang } from '@/lib/use-cases-types'
import { getUseCases,getUseCase } from '@/lib/use-cases'
import { copy } from '@/lib/use-cases-copy'
import { paymentReminderPath } from '@/lib/payment-reminder'
const base='https://webelle.store'
type Props={params:Promise<{lang:string;slug:string}>}
export const dynamicParams=false
export function generateStaticParams(){return languages.flatMap(lang=>getUseCases().map(c=>({lang,slug:c.slug})))}
async function load(params:Props['params']) {const {lang,slug}=await params;if(!isLang(lang))notFound();const c=getUseCase(slug);if(!c)notFound();return {lang,c,slug}}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {lang,c,slug}=await load(params);const d=c[lang];return {title:d.title,description:d.metaDescription,alternates:{canonical:casePath(lang,slug),languages:alternates(l=>casePath(l,slug))},openGraph:{type:'article',title:d.title,description:d.metaDescription,url:casePath(lang,slug),publishedTime:c.publishedAt,modifiedTime:c.updatedAt}}}
export default async function Page({params}:Props){
 const {lang,c,slug}=await load(params),d=c[lang],t=copy[lang],url=base+casePath(lang,slug)
 const fmt=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR',maximumFractionDigits:0})
 const schema={'@context':'https://schema.org','@graph':[
 {'@type':'Article',headline:d.title,description:d.metaDescription,datePublished:c.publishedAt,dateModified:c.updatedAt,inLanguage:lang,mainEntityOfPage:url,author:{'@type':'Organization',name:'WebElle',url:base},publisher:{'@type':'Organization',name:'WebElle',url:base}},
 {'@type':'HowTo',name:d.title,inLanguage:lang,step:d.howTheWorkflowWorks.map((text)=>({'@type':'HowToStep',text}))},
 {'@type':'FAQPage',mainEntity:d.faq.map(f=>({'@type':'Question',name:f.question,acceptedAnswer:{'@type':'Answer',text:f.answer}}))},
 {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'WebElle',item:base},{'@type':'ListItem',position:2,name:t.heading,item:base+casePath(lang)},{'@type':'ListItem',position:3,name:d.title,item:url}]}]}
 const offer=offers[c.relatedWebelleOffer],mail='mailto:hello@webelle.store?subject='+encodeURIComponent(offer+' — '+d.title)
 const related=c.problem==='Quote Follow-Up'||c.problem==='Unpaid Invoices'
 return <ResourceShell lang={lang} view="use-cases"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><div className="space-y-4"><Link className="underline text-sm" href={casePath(lang)}>← {t.back}</Link><LanguageLinks lang={lang} paths={Object.fromEntries(languages.map(l=>[l,casePath(l,slug)])) as Record<Lang,string>}/><h1 className="font-display uppercase text-4xl sm:text-6xl max-w-4xl">{d.title}</h1><p className="text-xl max-w-3xl">{d.summary}</p></div>
 <div className="grid md:grid-cols-[1fr_320px] gap-8 items-start"><article className="space-y-9 text-lg leading-relaxed"><p>{d.theProblem}</p><section><h2 className="font-bold text-2xl mb-2">{t.local}</h2><p>{d.localContext}</p></section><section><h2 className="font-bold text-2xl mb-4">{t.steps}</h2><ol className="space-y-4">{d.howTheWorkflowWorks.map((step,i)=><li className="flex items-start gap-3" key={i}><span className="bg-lavender rounded-full size-8 shrink-0 grid place-items-center font-bold text-sm">{i+1}</span><span>{step}</span></li>)}</ol></section><section className="bg-mint-light border rounded-2xl p-5"><h2 className="font-bold text-xl mb-2">{t.approval}</h2><p>{d.humanApprovalStep}</p></section><section className="bg-pink-light rounded-2xl p-5"><h2 className="font-bold text-xl mb-3">{t.example}</h2><blockquote className="whitespace-pre-wrap">{d.exampleOutput}</blockquote></section><section><h2 className="font-bold text-2xl mb-4">{t.faq}</h2>{d.faq.map(f=><details key={f.question} className="border-b py-4"><summary className="cursor-pointer font-semibold">{f.question}</summary><p className="mt-3">{f.answer}</p></details>)}</section>{c.sourceInspirationUrl&&<a href={c.sourceInspirationUrl} className="underline" rel="noopener noreferrer">{t.source}</a>}</article>
 <aside className="border rounded-2xl p-6 bg-muted space-y-3 md:sticky md:top-24"><h2 className="font-bold text-xl">{t.glance}</h2><dl className="space-y-3">{[[t.time,c.timeSavedPerWeek.toLocaleString(lang)],[t.cost,fmt.format(c.estimatedSetupCostEur)],[t.region,c.regions.join(' · ')],[t.tools,c.toolsUsed.join(', ')],[t.difficulty,c.difficulty==='Easy'?t.easy:t.medium]].map(([k,v])=><div key={k}><dt className="text-sm text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl><p className="text-xs text-muted-foreground">{t.estimate}</p></aside></div>
 <section className="border rounded-2xl p-6 space-y-4"><h2 className="font-bold text-xl">{t.cta}</h2><div className="flex flex-wrap gap-3 items-center"><ResourceCTA href={mail} offer={c.relatedWebelleOffer}>{t.contact}: {offer}</ResourceCTA>{related&&<Link className="underline font-semibold" href={c.problem==='Unpaid Invoices'?paymentReminderPath(lang):toolPath(lang)}>{t.free}</Link>}</div></section><NewsletterBox lang={lang}/></ResourceShell>
}
