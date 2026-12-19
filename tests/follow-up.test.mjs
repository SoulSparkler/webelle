import { test } from 'node:test'
import assert from 'node:assert/strict'
import { generate, trackerRow } from '../lib/follow-up.ts'
const base={mode:'quote',style:'en',formal:false,client:'Sophie',name:'Jan',business:'WebElle',project:'garden',amount:'450',reference:'Q-88',days:'3'}
const now=new Date(2026,11,19,12)
test('all five styles, two tones, two modes produce three distinct editable drafts',()=>{
 for(const style of ['en','nl-NL','nl-BE','fr-FR','fr-BE']) for(const formal of [false,true]) for(const mode of ['quote','invoice']){
  const m=generate({...base,style,formal,mode},now)
  assert.deepEqual(m.map(x=>x.day),mode==='quote'?[3,7,14]:[1,7,14])
  assert.equal(new Set(m.map(x=>x.body)).size,3)
  for(const x of m){assert.ok(x.body.includes('Q-88'));assert.ok(x.body.includes('Sophie'));assert.ok(x.body.includes('450'));assert.ok(x.short.length<x.body.length)}
 }
})
test('input is optional and a zero EUR amount is retained',()=>{
 const m=generate({...base,client:'',name:'',business:'',project:'',amount:'0',reference:''},now)
 assert.match(m[0].body,/€0/)
 assert.doesNotMatch(m[0].body,/undefined|NaN/)
})
test('tracker dates and spreadsheet formula injection safety',()=>{
 assert.equal(trackerRow(base,now).split('\t').at(-1),'2026-12-19')
 assert.equal(trackerRow({...base,days:'4'},now).split('\t').at(-1),'2026-12-22')
 assert.equal(trackerRow({...base,days:'22'},now).split('\t').at(-1),'')
 assert.equal(trackerRow({...base,client:'=SUM(1,2)'},now).split('\t')[0],"'=SUM(1,2)")
})

test('localized invoice landing pages have stable distinct paths and matching editorial copy', async()=>{
 const {paymentReminderSlugs,paymentReminderLanguage,paymentReminderPath,paymentReminderCopy}=await import('../lib/payment-reminder.ts')
 assert.deepEqual(paymentReminderSlugs,{en:'payment-reminder',nl:'betalingsherinnering',fr:'relance-facture-impayee'})
 const paths=['en','nl','fr'].map(lang=>{
  const copy=paymentReminderCopy[lang]
  assert.equal(paymentReminderLanguage(paymentReminderSlugs[lang]),lang)
  assert.ok(copy.title&&copy.description&&copy.exampleBody&&copy.mailSubject&&copy.invoiceAsk)
  assert.ok(copy.faq.length>=3&&copy.steps.length>=3)
  return paymentReminderPath(lang)
 })
 assert.equal(new Set(paths).size,3)
 assert.equal(paymentReminderLanguage('unknown'),undefined)
 assert.deepEqual(paths,['/tools/payment-reminder','/tools/betalingsherinnering','/tools/relance-facture-impayee'])
})
