import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import type { UseCase } from './use-cases-types'
const dir = join(process.cwd(),'content','use-cases')
export function getUseCases(): UseCase[] {
  return readdirSync(dir).filter(f=>f.endsWith('.json')&&f!=='schema.json').map(f=>JSON.parse(readFileSync(join(dir,f),'utf8')) as UseCase).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)||a.slug.localeCompare(b.slug))
}
export function getUseCase(slug:string) { return getUseCases().find(c=>c.slug===slug) }
