'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { generate,language,trackerRow,type Inputs,type Style,type Mode } from '@/lib/follow-up'
import { toolCopy } from '@/lib/follow-up-copy'
import { trackEvent } from '@/lib/analytics'
import { ResourceCTA } from './resource-links'
import type { Lang } from '@/lib/use-cases-types'
import { paymentReminderCopy,paymentReminderPath } from '@/lib/payment-reminder'
const field='w-full rounded-xl border border-black/20 bg-white px-3 py-2.5'
const button='border rounded-full px-4 py-2 text-sm font-semibold hover:bg-lavender-light'
const styles:Record<Style,string>={'nl-NL':'Nederlands (NL)','nl-BE':'Nederlands (BE / Vlaanderen)','fr-FR':'Français (FR)','fr-BE':'Français (BE)','en':'English'}
const defaultStyle:Record<Lang,Style>={en:'en',nl:'nl-NL',fr:'fr-FR'}
const stripe=process.env.NEXT_PUBLIC_STRIPE_PRO_PACK_URL
function stripeUrl(){try {const url=new URL(stripe||'');return url.protocol==='https:'&&url.hostname==='buy.stripe.com'?url.href:undefined}catch{return undefined}}
export function FollowUpGenerator({initialLang,invoiceOnly=false}:{initialLang:Lang;invoiceOnly?:boolean}){
 const router=useRouter()
 const [input,setInput]=useState<Inputs>({style:defaultStyle[initialLang],mode:invoiceOnly?'invoice':'quote',formal:invoiceOnly,client:'',name:'',business:'',project:'',amount:'',reference:'',days:invoiceOnly?'1':'3'})
 const [edits,setEdits]=useState<Record<number,{subject?:string;body?:string}>>({})
 const [feedback,setFeedback]=useState(''),[error,setError]=useState(false)
 const [today]=useState(()=>new Date())
 useEffect(()=>{setInput(old=>language(old.style)===initialLang?old:{...old,style:defaultStyle[initialLang]});setEdits({})},[initialLang])
 const lang=language(input.style),t=toolCopy[lang],messages=generate(input,today),pro=stripeUrl()
 const invoice=input.mode==='invoice',reminder=paymentReminderCopy[lang]
 const invoiceLink='mailto:hello@webelle.store?subject='+encodeURIComponent(reminder.mailSubject)
 function change<K extends keyof Inputs>(key:K,value:Inputs[K]){
  setInput(old=>({...old,[key]:value}));setEdits({});setFeedback('');setError(false)
 }
 function style(value:Style){change('style',value);const l=language(value);if(l!==lang)router.replace('?lang='+l,{scroll:false});trackEvent('Language switch',{language:l,region:value})}
 async function copy(value:string,key:string,kind:string){
  try{await navigator.clipboard.writeText(value);setFeedback(key);setError(false);trackEvent('Follow-up copy',{language:lang,mode:input.mode,kind})}catch{setFeedback(key);setError(true)}
 }
 const label=(title:string,key:'client'|'name'|'business'|'project'|'amount'|'reference'|'days',type='text')=><label className="block text-sm font-medium">{title}<input aria-label={title} className={field+' mt-1'} type={type} min={type==='number'?0:undefined} step={key==='amount'?'0.01':key==='days'?'1':undefined} max={key==='days'?36500:undefined} value={input[key]} onChange={e=>change(key,e.target.value)}/></label>
 return <div lang={lang} className="space-y-8">
 {!invoiceOnly&&<div className="space-y-3"><h1 className="font-display uppercase text-4xl sm:text-6xl max-w-4xl">{t.title}</h1><p className="text-xl text-muted-foreground">{t.intro}</p><Link className="inline-block font-semibold underline underline-offset-4" href={paymentReminderPath(lang)}>{reminder.title}</Link></div>}
 {invoiceOnly&&<p className="text-muted-foreground">{t.intro}</p>}
 {!invoiceOnly&&<div role="group" aria-label={t.title} className="flex flex-wrap gap-2">{(['quote','invoice'] as Mode[]).map(mode=><button key={mode} aria-pressed={mode===input.mode} onClick={()=>change('mode',mode)} className={'rounded-full px-5 py-3 font-semibold border '+(mode===input.mode?'bg-black text-white':'hover:bg-lavender-light')}>{t[mode]}</button>)}</div>}
 <div className="grid lg:grid-cols-[350px_1fr] gap-6 items-start">
 <section className="border rounded-2xl bg-lavender-light p-5 space-y-4 lg:sticky lg:top-24">
 <label className="block text-sm font-medium">{t.style}<select aria-label={t.style} className={field+' mt-1'} value={input.style} onChange={e=>style(e.target.value as Style)}>{Object.entries(styles).filter(([v])=>!invoiceOnly||language(v as Style)===initialLang).map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>
 <label className="block text-sm font-medium">{t.tone}<select aria-label={t.tone} className={field+' mt-1'} value={input.formal?'formal':'warm'} onChange={e=>change('formal',e.target.value==='formal')}><option value="warm">{t.warm}</option><option value="formal">{t.formal}</option></select></label>
 {label(t.client,'client')}{label(t.name,'name')}{label(t.business,'business')}{label(t.project,'project')}
 <div className="flex flex-wrap gap-1">{t.presets.map(p=><button key={p} className="text-xs border bg-white rounded-full px-3 py-1 hover:bg-pink-light" onClick={()=>change('project',p)}>{p}</button>)}</div>
 {label(t.amount,'amount','number')}{label(t.reference,'reference')}{label(input.mode==='quote'?t.sent:t.overdue,'days','number')}
 <p className="text-xs text-muted-foreground">{t.private}</p></section>
 <div className="space-y-5">
 <p className="text-sm bg-mint-light border rounded-xl p-4">{t.review}</p>
 {messages.map((m,i)=>{
 const subject=edits[i]?.subject??m.subject,body=edits[i]?.body??m.body
 const stages=input.mode==='quote'?t.stages:t.invoiceStages
 return <section key={i} className="border rounded-2xl p-5 sm:p-6 space-y-3">
 <div className="flex items-center gap-2"><span className="bg-pink-light rounded-full px-3 py-1 text-sm font-bold">{t.day} {m.day}</span><h2 className="font-bold text-lg">{stages[i]}</h2></div>
 <label className="block text-sm font-medium">{t.subject}<input aria-label={t.subject} className={field+' mt-1'} value={subject} onChange={e=>setEdits(old=>({...old,[i]:{...old[i],subject:e.target.value}}))}/></label>
 <label className="block text-sm font-medium">{t.body}<textarea aria-label={t.body} rows={7} className={field+' mt-1 resize-y'} value={body} onChange={e=>setEdits(old=>({...old,[i]:{...old[i],body:e.target.value}}))}/></label>
 <div className="flex flex-wrap gap-2"><button className="rounded-full bg-black text-white px-4 py-2 text-sm font-semibold" onClick={()=>copy(subject+'\n\n'+body,'mail'+i,'email')}>{feedback==='mail'+i&&!error?t.copied:t.copy}</button>
 <a className={button} href={'mailto:?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)}>{t.mail}</a>
 <button className={button} onClick={()=>copy(m.short,'sms'+i,'sms')}>{feedback==='sms'+i&&!error?t.copied:t.sms}</button></div></section>
 })}
 {Object.keys(edits).length>0&&<button className={button} onClick={()=>setEdits({})}>{t.reset}</button>}
 <section className="bg-muted border rounded-2xl p-5 space-y-3"><button className={button+' bg-white'} onClick={()=>copy(trackerRow(input,today),'tracker','tracker')}>{feedback==='tracker'&&!error?t.copied:t.tracker}</button><p className="text-xs text-muted-foreground">{t.trackerDesc}</p></section>
 <p role="status" aria-live="polite" className="text-sm">{feedback?(error?t.fail:t.copied):''}</p></div></div>
 <section className="border rounded-2xl bg-pink-light p-6 sm:p-8 space-y-4"><h2 className="font-bold text-2xl">{invoice?reminder.invoiceCta:t.cta}</h2><p>{invoice?reminder.invoiceCtaBody:t.ctaBody}</p><div className="flex gap-3 flex-wrap items-center">{invoice?<ResourceCTA href={invoiceLink} offer="custom-tools">{reminder.invoiceAsk}</ResourceCTA>:<><ResourceCTA href="/#quote-chaser" offer="quote-chaser">{t.ask}</ResourceCTA><a href="mailto:hello@webelle.store?subject=Quote%20Chaser" onClick={()=>trackEvent('WebElle CTA',{offer:'quote-chaser'})} className="underline">{t.email}</a></>}{pro&&!invoiceOnly&&<a href={pro} className={button}>{t.pro}</a>}</div></section>
 </div>
}
