import type { MetadataRoute } from 'next'
import { blogPosts, blogLanguageAlternates } from '@/lib/blog'
import { getUseCases } from '@/lib/use-cases'
import { languages, casePath, toolPath, alternates } from '@/lib/use-cases-types'
import { paymentReminderPath } from '@/lib/payment-reminder'
import { metaAdsPath } from '@/lib/meta-ads'
import { promptCatalog } from '@/lib/prompts'

const BASE_URL = 'https://webelle.store'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/kits`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/newsletter`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
  ]

  const businessTypes = ['curator', 'active', 'organizer', 'connector', 'ai']
  const resultRoutes: MetadataRoute.Sitemap = businessTypes.map((type) => ({
    url: `${BASE_URL}/results/${type}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAtISO || new Date(),
    ...(blogLanguageAlternates(post) ? { alternates: { languages: blogLanguageAlternates(post) } } : {}),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const promptRoutes: MetadataRoute.Sitemap = Object.values(promptCatalog).map((pack) => ({
    url: `${BASE_URL}/prompts/${pack.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const directoryRoutes: MetadataRoute.Sitemap = [
    {url: BASE_URL+'/use-cases'},
    ...languages.map(lang=>({url:BASE_URL+casePath(lang),alternates:{languages:alternates(l=>BASE_URL+casePath(l))}})),
    ...getUseCases().flatMap(c=>languages.map(lang=>({url:BASE_URL+casePath(lang,c.slug),lastModified:c.updatedAt,alternates:{languages:alternates(l=>BASE_URL+casePath(l,c.slug))}}))),
    {url:BASE_URL+'/tools/follow-up-generator'},
    ...languages.map(lang=>({url:BASE_URL+toolPath(lang),alternates:{languages:alternates(l=>BASE_URL+toolPath(l))}})),
  ]
  const adsRoutes: MetadataRoute.Sitemap = languages.map(lang => ({ url: BASE_URL+metaAdsPath(lang), alternates: { languages: alternates(l => BASE_URL+metaAdsPath(l)) } }))
  const reminderRoutes: MetadataRoute.Sitemap = languages.map(lang => ({ url: BASE_URL+paymentReminderPath(lang), alternates: { languages: alternates(l => BASE_URL+paymentReminderPath(l)) } }))
  return [...staticRoutes, ...resultRoutes, ...blogRoutes, ...promptRoutes, ...directoryRoutes, ...adsRoutes, ...reminderRoutes]
}
