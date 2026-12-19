'use client'
import Link from 'next/link'
import { languages, type Lang } from '@/lib/use-cases-types'
import { trackEvent } from '@/lib/analytics'
export function LanguageLinks({lang,paths}:{lang:Lang;paths:Record<Lang,string>}) {
 return <nav aria-label="Language" className="flex flex-wrap gap-2">{languages.map(l=><Link key={l} href={paths[l]} hrefLang={l} lang={l} aria-current={l===lang?'page':undefined} onClick={()=>trackEvent('Language switch',{language:l})} className={'rounded-full border px-4 py-2 text-sm font-medium '+(l===lang?'bg-black text-white':'hover:bg-lavender-light')}>{l.toUpperCase()}</Link>)}</nav>
}
export function ResourceCTA({href,children,offer}:{href:string;children:React.ReactNode;offer:string}) {
 return <a href={href} onClick={()=>trackEvent('WebElle CTA',{offer})} className="inline-flex rounded-full px-5 py-3 bg-black text-white font-semibold hover:bg-lavender hover:text-black">{children}</a>
}
