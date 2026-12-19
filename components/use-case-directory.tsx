'use client'
import { useState } from 'react'
import Link from 'next/link'
import { type Lang, type UseCase, industries, problems, casePath } from '@/lib/use-cases-types'
import { copy } from '@/lib/use-cases-copy'
const control='w-full rounded-xl border bg-white p-3'
export function UseCaseDirectory({lang,cases}:{lang:Lang;cases:UseCase[]}) {
 const t=copy[lang]
 const [industry,setIndustry]=useState(''),[problem,setProblem]=useState(''),[region,setRegion]=useState(''),[query,setQuery]=useState('')
 const norm=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
 const items=cases.filter(c=>(!industry||c.industry===industry)&&(!problem||c.problem===problem)&&(!region||c.regions.some(r=>r===region))&&norm([JSON.stringify(c[lang]),c.toolsUsed.join(' '),t.industries[industries.indexOf(c.industry)],t.problems[problems.indexOf(c.problem)]].join(' ')).includes(norm(query.trim())))
 return <div className="space-y-6"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 border rounded-2xl p-4 bg-muted">
 <label className="text-sm font-medium">{t.search}<input type="search" className={control} value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <label className="text-sm font-medium">{t.industry}<select className={control} value={industry} onChange={e=>setIndustry(e.target.value)}><option value="">{t.all}</option>{industries.map((x,i)=><option key={x} value={x}>{t.industries[i]}</option>)}</select></label>
 <label className="text-sm font-medium">{t.problem}<select className={control} value={problem} onChange={e=>setProblem(e.target.value)}><option value="">{t.all}</option>{problems.map((x,i)=><option key={x} value={x}>{t.problems[i]}</option>)}</select></label>
 <label className="text-sm font-medium">{t.region}<select className={control} value={region} onChange={e=>setRegion(e.target.value)}><option value="">{t.all}</option>{['NL','BE','FR'].map(x=><option key={x}>{x}</option>)}</select></label></div>
 <div role="status" className="text-sm text-muted-foreground">{items.length} / {cases.length}</div>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{items.map(c=><article key={c.slug} className="border rounded-2xl p-6 flex flex-col gap-3 hover:border-black"><span className="text-xs font-medium bg-pink-light rounded-full px-3 py-1 self-start">{t.problems[problems.indexOf(c.problem)]}</span><h2 className="text-xl font-bold"><Link href={casePath(lang,c.slug)}>{c[lang].title}</Link></h2><p className="text-muted-foreground">{c[lang].summary}</p><p className="text-sm">{c.regions.join(' · ')} · {c.difficulty==='Easy'?t.easy:t.medium}</p><Link className="mt-auto font-semibold underline underline-offset-4" href={casePath(lang,c.slug)}>{t.read} →</Link></article>)}</div>{!items.length&&<p>{t.empty}</p>}</div>
}
