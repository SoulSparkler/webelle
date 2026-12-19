'use client'
import { useState } from 'react'
import type { Lang } from '@/lib/use-cases-types'
const wording = {
en:{title:'One practical AI idea every week',desc:'A free digest for small-business owners, in your language.',consent:'I agree to receive the weekly small-business AI use-case digest by email. I can unsubscribe in one click.',button:'Continue to signup',fallback:'Open an email draft',note:'No subscription is created until you send the request and WebElle confirms it.',provider:'The form below is provided by beehiiv. Complete it to subscribe.',email:'Email address',subject:'Weekly WebElle digest — English',body:'I would like to receive the weekly small-business AI use-case digest in English. I consent to receiving it by email and understand I can unsubscribe.',privacy:'Questions about your data?'},
nl:{title:'Elke week een praktisch AI-idee',desc:'Een gratis nieuwsbrief voor zelfstandigen en kleine bedrijven.',consent:'Ik wil de wekelijkse nieuwsbrief met AI-praktijkvoorbeelden voor kleine bedrijven per mail ontvangen. Ik kan me met één klik uitschrijven.',button:'Verder naar inschrijven',fallback:'Open een e-mailconcept',note:'Je bent pas ingeschreven nadat je het verzoek hebt verstuurd en WebElle het heeft bevestigd.',provider:'Onderstaand formulier is van beehiiv. Vul het in om je in te schrijven.',email:'E-mailadres',subject:'Wekelijkse WebElle-nieuwsbrief — Nederlands',body:'Ik wil de wekelijkse nieuwsbrief met AI-praktijkvoorbeelden in het Nederlands ontvangen. Ik geef toestemming voor e-mails en weet dat ik me kan uitschrijven.',privacy:'Vragen over je gegevens?'},
fr:{title:'Une idée IA concrète chaque semaine',desc:'Une newsletter gratuite pour les indépendants et petites entreprises.',consent:'J’accepte de recevoir par e-mail la newsletter hebdomadaire de cas pratiques IA pour les petites entreprises. Je peux me désinscrire en un clic.',button:'Continuer vers l’inscription',fallback:'Ouvrir un brouillon de mail',note:'L’inscription ne sera effective qu’après envoi de votre demande et confirmation de WebElle.',provider:'Le formulaire ci-dessous est fourni par beehiiv. Remplissez-le pour vous abonner.',email:'Adresse e-mail',subject:'Newsletter WebElle — français',body:'Je souhaite recevoir la newsletter hebdomadaire de cas pratiques IA en français. Je consens à recevoir ces e-mails et sais que je peux me désinscrire.',privacy:'Des questions sur vos données ?'}
}
const raw = process.env.NEXT_PUBLIC_BEEHIIV_EMBED_URL
function safeEmbed() {try {const u=new URL(raw||'');return u.protocol==='https:' && (u.hostname==='beehiiv.com'||u.hostname.endsWith('.beehiiv.com'))?u.href:undefined} catch{return undefined}}
export function NewsletterBox({lang}:{lang:Lang}) {
 const t=wording[lang], embed=safeEmbed()
 const [consent,setConsent]=useState(false),[show,setShow]=useState(false),[email,setEmail]=useState('')
 return <section lang={lang} className="border rounded-3xl bg-lavender-light p-6 sm:p-9 space-y-4">
 <h2 className="font-display uppercase text-3xl">{t.title}</h2><p>{t.desc}</p>
 <form onSubmit={e=>{e.preventDefault();if(!consent)return;if(embed)setShow(true);else window.location.href='mailto:hello@webelle.store?subject='+encodeURIComponent(t.subject)+'&body='+encodeURIComponent(t.body+'\n'+email)}} className="space-y-4">
 {!embed&&<label className="block text-sm font-medium">{t.email}<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="block mt-1 p-3 border rounded-xl bg-white w-full max-w-md"/></label>}
 <label className="flex items-start gap-3 text-sm"><input required type="checkbox" checked={consent} onChange={e=>{setConsent(e.target.checked);if(!e.target.checked)setShow(false)}} className="mt-1 size-4 shrink-0"/><span>{t.consent}</span></label>
 <button disabled={!consent} className="rounded-full bg-black text-white px-5 py-3 font-semibold disabled:opacity-40">{embed?t.button:t.fallback}</button>
 </form>{embed?show&&consent&&<><p className="text-sm">{t.provider}</p><iframe title={t.title} src={embed} className="w-full min-h-96 border-0 rounded-xl bg-white" loading="lazy" referrerPolicy="no-referrer"/></>:<p className="text-sm text-muted-foreground">{t.note}</p>}
 <p className="text-xs text-muted-foreground">{t.privacy} <a className="underline" href="mailto:hello@webelle.store">hello@webelle.store</a></p>
 </section>
}
