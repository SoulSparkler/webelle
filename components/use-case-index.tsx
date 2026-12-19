import { ResourceShell } from './resource-shell'
import { LanguageLinks } from './resource-links'
import { NewsletterBox } from './newsletter-box'
import { UseCaseDirectory } from './use-case-directory'
import { casePath,type Lang } from '@/lib/use-cases-types'
import { getUseCases } from '@/lib/use-cases'
import { copy } from '@/lib/use-cases-copy'
export function UseCaseIndex({lang}:{lang:Lang}) {
 const t=copy[lang]
 return <ResourceShell lang={lang} view="use-cases"><div className="space-y-5"><LanguageLinks lang={lang} paths={{en:casePath('en'),nl:casePath('nl'),fr:casePath('fr')}}/><h1 className="font-display uppercase text-5xl sm:text-7xl max-w-4xl">{t.heading}</h1><p className="text-xl max-w-2xl text-muted-foreground">{t.intro}</p></div><UseCaseDirectory lang={lang} cases={getUseCases()}/><NewsletterBox lang={lang}/></ResourceShell>
}
