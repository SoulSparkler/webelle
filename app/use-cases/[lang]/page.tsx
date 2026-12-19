import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { UseCaseIndex } from '@/components/use-case-index'
import { alternates,casePath,isLang,languages } from '@/lib/use-cases-types'
import { copy } from '@/lib/use-cases-copy'
type Props={params:Promise<{lang:string}>}
export const dynamicParams=false
export function generateStaticParams(){return languages.map(lang=>({lang}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {lang}=await params;if(!isLang(lang))notFound();const t=copy[lang];return {title:t.heading,description:t.intro,alternates:{canonical:casePath(lang),languages:alternates(l=>casePath(l))},openGraph:{title:t.heading,description:t.intro,url:casePath(lang)}}}
export default async function Page({params}:Props){const {lang}=await params;if(!isLang(lang))notFound();return <UseCaseIndex lang={lang}/>}
