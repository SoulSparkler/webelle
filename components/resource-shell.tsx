import { Header } from './header'
import { Footer } from './footer'
import type { Lang } from '@/lib/use-cases-types'
export function ResourceShell({lang,view,children}:{lang:Lang;view:'use-cases'|'free-tool';children:React.ReactNode}) {
  return <div className="min-h-screen bg-background"><Header currentView={view}/><main lang={lang} className="max-w-6xl mx-auto px-5 pt-28 pb-20 space-y-10">{children}</main><Footer/></div>
}
