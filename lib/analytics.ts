type Props = Record<string,string|number|boolean>
export function trackEvent(name:string,props:Props={}) {
  if (typeof window==='undefined'||!process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) return
  try { (window as Window & {plausible?:(name:string,options:{props:Props})=>void}).plausible?.(name,{props}) } catch {}
}
