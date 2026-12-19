export const languages = ['en','nl','fr'] as const
export type Lang = typeof languages[number]
export function isLang(value: unknown): value is Lang { return languages.some(l => l === value) }
export const industries = ['Trades & Local Services','Freelancers & Consultants','E-commerce & Retail','Agencies & B2B','Clinics & Hospitality'] as const
export const problems = ['Quote Follow-Up','Unpaid Invoices','Inbox Overload','Lead Tracking','Admin & Proposals'] as const
export const offers = {'quote-chaser':'Quote Chaser','lead-desk':'Lead Desk','inbox-copilot':'Inbox Copilot','custom-tools':'Custom tools','workflow-automation':'Workflow automation'} as const
export type LocalCase = {title:string;metaDescription:string;summary:string;localContext:string;theProblem:string;howTheWorkflowWorks:string[];humanApprovalStep:string;exampleOutput:string;faq:{question:string;answer:string}[]}
export type UseCase = {slug:string;publishedAt:string;updatedAt:string;industry:typeof industries[number];problem:typeof problems[number];regions:('NL'|'BE'|'FR')[];timeSavedPerWeek:number;estimatedSetupCostEur:number;difficulty:'Easy'|'Medium';toolsUsed:string[];relatedWebelleOffer:keyof typeof offers;sourceInspirationUrl?:string} & Record<Lang,LocalCase>
export const casePath = (lang:Lang,slug?:string) => '/use-cases/'+lang+(slug?'/'+slug:'')
export function alternates(path:(lang:Lang)=>string) {
  return {en:path('en'),'nl-NL':path('nl'),'nl-BE':path('nl'),'fr-FR':path('fr'),'fr-BE':path('fr'),'x-default':path('en')}
}
export const toolPath = (lang:Lang) => '/tools/follow-up-generator?lang='+lang
