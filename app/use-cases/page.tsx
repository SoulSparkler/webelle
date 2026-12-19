import type { Metadata } from 'next'
import { UseCaseIndex } from '@/components/use-case-index'
import { alternates,casePath } from '@/lib/use-cases-types'
import { copy } from '@/lib/use-cases-copy'
export const metadata:Metadata={title:copy.en.heading,description:copy.en.intro,alternates:{canonical:casePath('en'),languages:alternates(l=>casePath(l))}}
export default function Page(){return <UseCaseIndex lang="en"/>}
