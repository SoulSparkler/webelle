import { notFound } from "next/navigation"
import { MetaAdsPage, metaAdsMetadata } from "@/components/meta-ads-page"
type Props = { params: Promise<{lang:string}> }
export const dynamicParams = false
export function generateStaticParams() { return [{lang:"nl"}, {lang:"fr"}] }
export async function generateMetadata({params}: Props) {
 const {lang} = await params
 if(lang !== "nl" && lang !== "fr") notFound()
 return metaAdsMetadata(lang)
}
export default async function Page({params}: Props) {
 const {lang} = await params
 if(lang !== "nl" && lang !== "fr") notFound()
 return <MetaAdsPage lang={lang}/>
}
