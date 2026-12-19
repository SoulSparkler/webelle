import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ResourceShell } from '@/components/resource-shell'
import { LanguageLinks } from '@/components/resource-links'
import { FollowUpGenerator } from '@/components/follow-up-generator'
import { alternates, casePath, languages, toolPath } from '@/lib/use-cases-types'
import { paymentReminderCopy, paymentReminderLanguage, paymentReminderPath, paymentReminderSlugs } from '@/lib/payment-reminder'

type Props = { params: Promise<{ reminder: string }> }
export const dynamicParams = false
export function generateStaticParams() { return languages.map(lang => ({ reminder: paymentReminderSlugs[lang] })) }
async function load(params: Props['params']) {
  const { reminder } = await params
  const lang = paymentReminderLanguage(reminder)
  if (!lang) notFound()
  return { lang, t: paymentReminderCopy[lang] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t } = await load(params)
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: paymentReminderPath(lang), languages: alternates(paymentReminderPath) },
    openGraph: { type: 'website', title: t.title, description: t.description, url: paymentReminderPath(lang), locale: lang === 'nl' ? 'nl_NL' : lang === 'fr' ? 'fr_FR' : 'en_GB' },
    twitter: { card: 'summary', title: t.title, description: t.description },
  }
}

export default async function Page({ params }: Props) {
  const { lang, t } = await load(params)
  const paths = { en: paymentReminderPath('en'), nl: paymentReminderPath('nl'), fr: paymentReminderPath('fr') }
  return <ResourceShell lang={lang} view="free-tool">
    <LanguageLinks lang={lang} paths={paths} />
    <section className="grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-10 items-start">
      <div className="space-y-5">
        <h1 className="font-display uppercase text-4xl sm:text-6xl text-balance leading-tight">{t.title}</h1>
        <p className="text-xl leading-relaxed">{t.intro}</p>
        <p className="text-sm text-muted-foreground">{t.regional}</p>
        <a href="#generator" className="inline-flex rounded-full px-6 py-3 bg-black text-white font-semibold hover:bg-lavender hover:text-black">{t.generate}</a>
      </div>
      <div className="border-2 border-black rounded-3xl bg-lavender-light p-5 sm:p-8 min-w-0">
        <h2 className="font-bold text-lg">{t.exampleLabel}</h2>
        <div className="mt-4 rounded-2xl bg-white p-5 border space-y-3">
          <p className="font-semibold">{t.exampleSubject}</p>
          <p className="whitespace-pre-line leading-relaxed">{t.exampleBody}</p>
        </div>
      </div>
    </section>
    <section id="generator" className="scroll-mt-24 space-y-6">
      <h2 className="font-display uppercase text-3xl sm:text-5xl">{t.toolHeading}</h2>
      <FollowUpGenerator initialLang={lang} invoiceOnly />
    </section>
    <section className="max-w-3xl space-y-6 leading-relaxed">
      <h2 className="font-display uppercase text-3xl sm:text-4xl">{t.stepsHeading}</h2>
      <ol className="list-decimal pl-6 space-y-3">{t.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <p className="rounded-2xl bg-mint-light border p-5 text-sm">{t.safety}</p>
    </section>
    <section className="max-w-3xl space-y-4">
      <h2 className="font-display uppercase text-3xl sm:text-4xl">{t.faqHeading}</h2>
      {t.faq.map(item => <details className="border-b py-4" key={item.question}><summary className="font-semibold cursor-pointer">{item.question}</summary><p className="mt-3 leading-relaxed">{item.answer}</p></details>)}
    </section>
    <section className="border rounded-2xl p-6 sm:p-8 bg-pink-light space-y-4">
      <h2 className="font-bold text-2xl">{t.workflowHeading}</h2>
      <p>{t.workflowBody}</p>
      <Link href={casePath(lang, 'overdue-invoice-peppol-reminders')} className="font-semibold underline underline-offset-4 block">{t.workflowLink}</Link>
      <Link href={toolPath(lang)} className="underline underline-offset-4 block">{t.quoteLink}</Link>
    </section>
  </ResourceShell>
}
