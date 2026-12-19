import type { Metadata } from 'next'
import { LanguageLinks } from '@/components/resource-links'
import { ResourceShell } from '@/components/resource-shell'
import { FollowUpGenerator } from '@/components/follow-up-generator'
import { alternates,isLang,toolPath } from '@/lib/use-cases-types'
import { toolCopy } from '@/lib/follow-up-copy'
type Props={searchParams:Promise<{lang?:string|string[]}>}
export async function generateMetadata({searchParams}:Props):Promise<Metadata>{const {lang}=await searchParams;const l=isLang(lang)?lang:'en';const t=toolCopy[l];return {title:t.title,description:t.intro,alternates:{canonical:toolPath(l),languages:alternates(toolPath)},openGraph:{title:t.title,description:t.intro,url:toolPath(l)}}}
export default async function Page({searchParams}:Props){const {lang}=await searchParams;const l=isLang(lang)?lang:'en';return <ResourceShell lang={l} view="free-tool"><LanguageLinks lang={l} paths={{en:toolPath('en'),nl:toolPath('nl'),fr:toolPath('fr')}}/><FollowUpGenerator initialLang={l}/></ResourceShell>}
