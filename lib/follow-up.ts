import type { Lang } from './use-cases-types'
export type Style = 'en'|'nl-NL'|'nl-BE'|'fr-FR'|'fr-BE'
export type Mode = 'quote'|'invoice'
export type Inputs = {style:Style;mode:Mode;formal:boolean;client:string;name:string;business:string;project:string;amount:string;reference:string;days:string}
export type Message = {subject:string;body:string;short:string;day:number}
export function language(style:Style):Lang {return style.startsWith('nl')?'nl':style.startsWith('fr')?'fr':'en'}
export function dates(days:string,now=new Date()) {
 const elapsed=Math.max(0,Math.min(36500,Math.floor(Number(days)||0)))
 const offset=(n:number)=>{const d=new Date(now);d.setDate(d.getDate()+n);return d}
 return {elapsed,origin:offset(-elapsed),offset}
}
export function generate(input:Inputs,now=new Date()):Message[] {
 const {style,mode,formal,client,name,business,project,amount,reference,days}=input
 const l=language(style),locale=style==='en'?'en-IE':style
 const {origin,elapsed,offset}=dates(days,now)
 const format=(d:Date)=>new Intl.DateTimeFormat(locale,{dateStyle:'medium'}).format(d)
 const money=amount.trim()!==''&&Number.isFinite(Number(amount))&&Number(amount)>=0?new Intl.NumberFormat(locale,{style:'currency',currency:'EUR'}).format(Number(amount)):''
 const sign=[name,business].filter(Boolean).join(' — ')
 const q=mode==='quote', ref=reference?' ('+reference+')':'', cost=money?' — '+money:''
 const due=format(origin), finalDate=format(offset(Math.max(0,14-elapsed)+7))
 const day=q?[3,7,14]:[1,7,14]
 let subjects:string[], bodies:string[], shorts:string[], greeting:string, closing:string
 if(l==='nl'){
  const you=formal?'u':'je',your=formal?'uw':'je',poss=style==='nl-BE'?'dossier':'aanvraag'
  greeting=(formal?'Beste':style==='nl-BE'?'Dag':'Hoi')+(client?' '+client:'')+','
  closing=formal?'Met vriendelijke groet,':style==='nl-BE'?'Vriendelijke groeten,':'Groet,'
  const item=(q?'offerte':'factuur')+ref+(project?' voor '+project:'')+cost
  subjects=q?['Is de offerte goed aangekomen?'+ref,'Even over '+(project||'de offerte')+ref,'Zal ik de '+poss+' openhouden?'+ref]:['Vriendelijke betalingsherinnering'+ref,'Betalingsherinnering'+ref,'Laatste betalingsherinnering'+ref]
  bodies=q?[
   'Ik wilde even vragen of '+you+' mijn '+item+' goed '+(formal?'heeft':'hebt')+' ontvangen. Zijn er vragen? Ik licht de offerte graag toe.',
   'Ik kom nog even terug op mijn '+item+'. Als '+your+' wensen of budget veranderd zijn, kunnen we bekijken of een andere aanpak of uitvoering in fases beter past. Laat gerust weten wat '+you+' nodig '+(formal?'heeft':'hebt')+'.',
   'Ik wilde nog één keer informeren naar de '+item+'. Wil '+you+' ermee verder, of kan ik de '+poss+' voorlopig afsluiten? Geen probleem als het nu niet uitkomt.'
  ]:[
   'Volgens mijn administratie staat de '+item+' nog open. De afgesproken vervaldatum was '+due+'. Misschien is de betaling aan '+your+' aandacht ontsnapt. Wil '+you+' dit even nakijken? Als de betaling al onderweg is, bedankt!',
   'Ik heb nog geen betaling ontvangen voor de '+item+', vervallen op '+due+'. Wil '+you+' laten weten wanneer het bedrag wordt overgemaakt? Als er iets niet klopt of als '+you+' een kopie nodig '+(formal?'heeft':'hebt')+', hoor ik het graag.',
   'De '+item+' met vervaldatum '+due+' staat volgens mijn administratie nog open. Wil '+you+' uiterlijk '+finalDate+' betalen of contact opnemen om een oplossing af te spreken? Bij uitblijven van een reactie bekijk ik welke vervolgstap passend is.'
  ]
  shorts=q?['Is mijn '+item+' aangekomen? Ik beantwoord graag vragen.','Zullen we de '+item+' nog eens bekijken of aanpassen?','Wil '+you+' verder met de '+item+', of zal ik het dossier sluiten?']:['Wil '+you+' de openstaande '+item+' nakijken?','Wanneer kan ik de betaling van de '+item+' verwachten?','Wil '+you+' de '+item+' uiterlijk '+finalDate+' regelen of contact opnemen?']
 } else if(l==='fr'){
  const you=formal?'vous':'tu',your=formal?'votre':'ton'
  const item=(q?'devis':'facture')+ref+(project?' pour '+project:'')+cost
  greeting=(formal?'Bonjour':style==='fr-BE'?'Bonjour':'Salut')+(client?' '+client:'')+','
  closing=formal?'Bien cordialement,':style==='fr-BE'?'Bien à toi,':'À bientôt,'
  subjects=q?['Avez-vous reçu mon devis ?'+ref,'Un point sur le devis'+ref,'Faut-il garder le dossier ouvert ?'+ref]:['Petit rappel de règlement'+ref,'Relance de facture'+ref,'Dernier rappel de règlement'+ref]
  if(!formal&&q)subjects[0]='As-tu reçu mon devis ?'+ref
  bodies=q?[
   'Je voulais vérifier si '+you+' '+(formal?'avez':'as')+' bien reçu mon '+item+'. Je reste disponible si '+you+' '+(formal?'avez':'as')+' des questions.',
   'Je reviens vers '+(formal?'vous':'toi')+' au sujet du '+item+'. Si '+your+' budget ou '+(formal?'vos':'tes')+' besoins ont évolué, nous pouvons revoir le périmètre ou envisager une réalisation en plusieurs étapes.',
   'Je fais un dernier point sur le '+item+'. '+(formal?'Souhaitez-vous':'Souhaites-tu')+' poursuivre le projet ou puis-je clôturer le dossier pour le moment ? Aucun souci si ce n’est plus d’actualité.'
  ]:[
   'Sauf erreur de ma part, la '+item+', arrivée à échéance le '+due+', reste à régler. '+(formal?'Pourriez-vous':'Pourrais-tu')+' vérifier si le paiement est prévu ? Si le virement est déjà parti, merci !',
   'À ce jour, je n’ai pas reçu le règlement de la '+item+', échue le '+due+'. '+(formal?'Pouvez-vous':'Peux-tu')+' me confirmer la date de paiement prévue ? Je peux transmettre un duplicata si nécessaire.',
   'Malgré mes précédents rappels, la '+item+', échue le '+due+', reste impayée selon mes relevés. Merci de régulariser la situation ou de me contacter avant le '+finalDate+' pour convenir d’une solution. Sans retour, j’examinerai les suites appropriées.'
  ]
  shorts=q?['Mon '+item+' est-il bien arrivé ? Je reste disponible.','On peut ajuster le '+item+' si nécessaire.','On garde le dossier ouvert pour le '+item+' ?']:['Petit rappel : la '+item+' reste à régler.','Quand le règlement de la '+item+' est-il prévu ?','Merci de régler la '+item+' avant le '+finalDate+' ou de me contacter.']
 }else{
  const item=(q?'quote':'invoice')+ref+(project?' for '+project:'')+cost
  greeting=(formal?'Dear':'Hi')+(client?' '+client:'')+','
  closing=formal?'Kind regards,':'Best,'
  subjects=q?['Did my quote reach you?'+ref,'Checking in on your quote'+ref,'Should I keep this quote open?'+ref]:['Friendly payment reminder'+ref,'Payment reminder'+ref,'Final payment reminder'+ref]
  bodies=q?[
   'I just wanted to check that you received my '+item+'. I’m happy to answer any questions.',
   'I’m following up on my '+item+'. If your needs or budget have changed, we can discuss adjusting the scope or doing the work in stages. Let me know what would help.',
   'I wanted to check in one last time about my '+item+'. Would you like to continue, or should I close the file for now? No problem if the timing isn’t right.'
  ]:[
   'Our records show that the '+item+', due on '+due+', is still outstanding. It may have slipped through. Could you check whether payment has been arranged? If it is already on its way, thank you.',
   'We have not yet received payment for the '+item+', due on '+due+'. Could you confirm when payment is expected? Please let me know if you need a duplicate or if anything is unclear.',
   'According to our records, the '+item+', due on '+due+', remains outstanding after earlier reminders. Please arrange payment or contact me by '+finalDate+' to agree a solution. If I do not hear back, I will review the appropriate next steps.'
  ]
  shorts=q?['Did my '+item+' reach you? Happy to answer questions.','Would adjusting the '+item+' help?','Would you like to proceed with the '+item+', or should I close the file?']:['Could you check the outstanding '+item+'?','When can I expect payment for the '+item+'?','Please arrange payment for the '+item+' by '+finalDate+' or contact me.']
 }
 return subjects.map((subject,i)=>({subject,body:[greeting,bodies[i],closing+(sign?'\n'+sign:'')].join('\n\n'),short:[greeting,shorts[i],sign].filter(Boolean).join(' '),day:day[i]}))
}
export function trackerRow(input:Inputs,now=new Date()) {
 const {elapsed,offset}=dates(input.days,now)
 const cadence=input.mode==='quote'?[3,7,14]:[1,7,14]
 const next=cadence.find(d=>d>=elapsed)
 const nextDate=next===undefined?'':offset(next-elapsed)
 const iso=nextDate? [nextDate.getFullYear(),String(nextDate.getMonth()+1).padStart(2,'0'),String(nextDate.getDate()).padStart(2,'0')].join('-'):''
 const safe=(s:string)=>{const clean=s.replace(/[\t\r\n]/g,' ');return /^\s*[=+\-@]/.test(clean)?"'"+clean:clean}
 const amount=input.amount.trim()!==''&&Number.isFinite(Number(input.amount))&&Number(input.amount)>=0?Number(input.amount).toFixed(2):''
 return [input.client,input.reference,amount,input.mode==='quote'?'Open quote':'Unpaid invoice',iso].map(safe).join('\t')
}
