import type { Lang } from './use-cases-types'

export const paymentReminderSlugs = {
  en: 'payment-reminder',
  nl: 'betalingsherinnering',
  fr: 'relance-facture-impayee',
} as const

export const paymentReminderPath = (lang: Lang) => '/tools/' + paymentReminderSlugs[lang]
export const paymentReminderLanguage = (slug: string): Lang | undefined =>
  (Object.keys(paymentReminderSlugs) as Lang[]).find(lang => paymentReminderSlugs[lang] === slug)

const paymentReminderTopic: Record<Lang, {
  title: string; description: string; intro: string; exampleLabel: string; exampleSubject: string; exampleBody: string;
  generate: string; toolHeading: string; stepsHeading: string; steps: string[]; safety: string;
  faqHeading: string; faq: { question: string; answer: string }[];
  workflowHeading: string; workflowBody: string; workflowLink: string; quoteLink: string; mailSubject: string;
  invoiceCta: string; invoiceCtaBody: string; invoiceAsk: string; regional: string;
}> = {
  nl: {
    title: 'Betalingsherinnering: voorbeeld en gratis generator',
    description: 'Maak een vriendelijke betalingsherinnering voor een openstaande factuur. Drie gratis e-mailvoorbeelden voor zzp’ers, zelfstandigen en kleine bedrijven.',
    intro: 'Een factuur nog niet betaald? Maak in een paar minuten een vriendelijke eerste betalingsherinnering, een duidelijkere vervolgmail en een laatste herinnering. Pas de teksten zelf aan vóór je ze verstuurt.',
    exampleLabel: 'Voorbeeld van een vriendelijke betalingsherinnering',
    exampleSubject: 'Betalingsherinnering factuur 2026-042',
    exampleBody: 'Beste Sophie,\n\nVolgens mijn administratie staat factuur 2026-042 van € 450 nog open. Misschien is de betaling aan je aandacht ontsnapt. Zou je willen nakijken of deze is ingepland? Als je de factuur al hebt betaald, bedankt! Laat het gerust weten als je een kopie nodig hebt.\n\nMet vriendelijke groet,\nRobin',
    generate: 'Maak mijn betalingsherinnering',
    toolHeading: 'Maak je eigen herinneringsmail',
    stepsHeading: 'Zo schrijf je een goede betalingsherinnering',
    steps: [
      'Controleer eerst je boekhouding en bank: is de factuur werkelijk onbetaald en is het saldo correct?',
      'Vermeld het factuurnummer, het openstaande bedrag en de afgesproken vervaldatum. Houd je eerste bericht vriendelijk.',
      'Vraag om een concrete reactie of verwachte betaaldatum. Bied een kopie van de factuur aan als er iets onduidelijk is.',
      'Bewaar de reactie in je factuuroverzicht. Stop de opvolging bij betaling, een betwisting of een betaalafspraak; beoordeel de volgende stap zelf.',
    ],
    safety: 'De voorbeeldmails zijn gewone betalingsherinneringen, geen juridische aanmaningen. De voorbeeldmomenten zijn geen wettelijke termijnen. Controleer je afspraken en de toepasselijke regels voordat je kosten, rente of een formele vervolgstap noemt.',
    faqHeading: 'Veelgestelde vragen over betalingsherinneringen',
    faq: [
      { question: 'Wat is een goede tekst voor een betalingsherinnering?', answer: 'Een korte, beleefde mail met het factuurnummer, het openstaande saldo, de afgesproken vervaldatum en een duidelijke vraag. Begin met de mogelijkheid dat een betaling je administratie nog niet heeft bereikt.' },
      { question: 'Hoe schrijf ik een tweede betalingsherinnering?', answer: 'Verwijs naar de factuur en eerdere herinnering. Vraag vriendelijk om bevestiging van een verwachte betaaldatum en bied aan om een onduidelijkheid op te lossen. Controleer altijd de laatste betaling en correspondentie.' },
      { question: 'Is dit ook bruikbaar voor Belgische zelfstandigen en Nederlandse zzp’ers?', answer: 'Ja. Kies Nederlands (NL) of Nederlands (BE / Vlaanderen) en je gewenste aanspreekvorm. De generator schrijft gewone e-mailconcepten; hij verwerkt geen facturen en bepaalt geen wettelijke termijnen of vergoedingen.' },
      { question: 'Verstuurt WebElle mijn betalingsherinnering automatisch?', answer: 'Nee. Je vult de gegevens in je browser in, bewerkt de tekst en kiest zelf of je kopieert of een e-mailconcept opent. Controleer altijd de juiste ontvanger, het saldo en betaalstatus.' },
    ],
    workflowHeading: 'Van losse mails naar een vaste opvolgwerkwijze',
    workflowBody: 'Heb je elke maand meerdere openstaande facturen? Werk met één overzicht van openstaande bedragen en een wachtrij van concepten voor menselijke goedkeuring. Laat een opvolging nooit doorgaan als de factuur betaald of betwist is.',
    workflowLink: 'Bekijk het praktijkvoorbeeld voor openstaande facturen',
    quoteLink: 'Een offerte in plaats van een factuur opvolgen? Gebruik de offertegenerator.',
    mailSubject: 'Betalingsherinneringen automatiseren',
    invoiceCta: 'Elke maand handmatig facturen opvolgen?',
    invoiceCtaBody: 'WebElle kan een opvolgworkflow rond je bestaande facturatie en spreadsheet ontwerpen, met controle van betalingen en concepten vóór verzending. We bespreken eerst wat er nodig is.',
    invoiceAsk: 'Vraag een voorstel voor factuuropvolging',
    regional: 'Voor zzp’ers in Nederland en zelfstandigen in Vlaanderen. Kies je regio en toon in de generator.',
  },
  fr: {
    title: 'Relance de facture impayée : modèle de mail gratuit',
    description: 'Créez gratuitement trois mails de relance pour une facture impayée. Modèles personnalisables pour indépendants, TPE et PME, en France et en Belgique.',
    intro: 'Une facture reste à régler ? Préparez un premier rappel courtois, une deuxième relance plus précise et un dernier message. Personnalisez chaque modèle de mail avant de l’envoyer.',
    exampleLabel: 'Exemple de mail pour relancer une facture impayée',
    exampleSubject: 'Rappel de règlement – facture 2026-042',
    exampleBody: 'Bonjour Sophie,\n\nSauf erreur de ma part, la facture 2026-042 d’un montant de 450 € reste à régler selon mes relevés. Pourriez-vous vérifier si le paiement est prévu ? Si le virement a déjà été effectué, je vous remercie. Je reste à votre disposition si vous avez besoin d’un duplicata.\n\nBien cordialement,\nCamille',
    generate: 'Créer mon mail de relance',
    toolHeading: 'Personnalisez votre relance de facture',
    stepsHeading: 'Comment relancer une facture impayée par mail ?',
    steps: [
      'Vérifiez votre comptabilité et les derniers règlements. Confirmez le montant réellement restant dû et l’échéance convenue.',
      'Indiquez le numéro de facture, le montant et la date d’échéance. Privilégiez un premier rappel bref et courtois.',
      'Demandez une confirmation du paiement prévu. Proposez un duplicata ou une discussion si le client signale un problème.',
      'Notez les réponses, échéanciers, litiges et règlements. Suspendez les rappels dès qu’un paiement, une contestation ou un accord nécessite votre attention.',
    ],
    safety: 'Ces modèles sont des rappels amiables et ne constituent pas une mise en demeure. Les jours proposés sont indicatifs, pas des délais légaux. Vérifiez vos conditions et les règles applicables avant d’ajouter des frais ou de prendre une mesure formelle.',
    faqHeading: 'Questions fréquentes sur les relances de factures',
    faq: [
      { question: 'Comment formuler une relance de facture poliment ?', answer: 'Commencez par « Sauf erreur de ma part » ou « Selon mes relevés ». Rappelez la référence, le solde et l’échéance, puis demandez si le virement est prévu. Évitez les accusations et proposez d’envoyer un duplicata.' },
      { question: 'Comment rédiger un deuxième mail de relance ?', answer: 'Rappelez la facture et le premier message, demandez une date de règlement prévue et proposez de résoudre un éventuel désaccord. Relisez vos échanges et vérifiez les paiements récents avant d’envoyer.' },
      { question: 'Puis-je utiliser ces modèles en Belgique et en France ?', answer: 'Oui, sélectionnez Français (FR) ou Français (BE), ainsi que le tutoiement ou le vouvoiement. Les modèles ne calculent pas de frais et ne déterminent pas les règles juridiques applicables.' },
      { question: 'Le générateur envoie-t-il les relances automatiquement ?', answer: 'Non. Saisissez les informations dans votre navigateur, puis copiez le texte ou ouvrez un brouillon. Vous choisissez le destinataire et vérifiez chaque message avant envoi.' },
    ],
    workflowHeading: 'Ne plus réécrire les relances à chaque facture',
    workflowBody: 'Si vous gérez plusieurs factures en attente, un tableau unique et une file de brouillons à valider peuvent simplifier le suivi. L’automatisation doit tenir compte des paiements, litiges et réponses avant toute nouvelle relance.',
    workflowLink: 'Découvrir le cas pratique de suivi des factures',
    quoteLink: 'Vous souhaitez relancer un devis ? Utilisez le générateur de relances de devis.',
    mailSubject: 'Automatiser les relances de factures',
    invoiceCta: 'Vous relancez vos factures à la main chaque mois ?',
    invoiceCtaBody: 'WebElle peut concevoir un suivi à partir de votre logiciel de facturation et de vos tableaux, avec vérification des paiements et validation des brouillons. Le périmètre est défini avec vous.',
    invoiceAsk: 'Demander un devis pour automatiser le suivi',
    regional: 'Pour les indépendants et petites entreprises en France, en Wallonie et à Bruxelles. Choisissez votre région et votre formule de politesse.',
  },
  en: {
    title: 'Payment reminder email: free template and generator',
    description: 'Create three editable payment reminder emails for outstanding invoices. Free templates for freelancers and small businesses, with no account or automatic sending.',
    intro: 'An invoice is still outstanding? Prepare a friendly first reminder, a more specific follow-up and a final reminder. Review and personalise each message before sending it.',
    exampleLabel: 'Example of a friendly payment reminder email',
    exampleSubject: 'Payment reminder – invoice 2026-042',
    exampleBody: 'Hi Sophie,\n\nOur records show that invoice 2026-042 for €450 is still outstanding. It may have slipped through. Could you check whether payment has been arranged? If it is already on its way, thank you. Please let me know if you need a copy.\n\nKind regards,\nRobin',
    generate: 'Create my payment reminder',
    toolHeading: 'Write your own payment reminder email',
    stepsHeading: 'How to follow up on an outstanding invoice',
    steps: [
      'Check your accounting records and recent payments. Confirm the outstanding balance and agreed due date.',
      'Include the invoice reference, balance and due date. Keep the first reminder short and courteous.',
      'Ask for the expected payment date and offer a copy of the invoice if anything is unclear.',
      'Record replies, payment plans, disputes and payments. Pause follow-ups when the situation changes and review the next step yourself.',
    ],
    safety: 'These are ordinary payment reminders, not formal legal notices. Example timings are illustrative, not legal deadlines. Check your agreed terms and local requirements before adding charges or escalating.',
    faqHeading: 'Payment reminder email FAQs',
    faq: [
      { question: 'How do I write a polite payment reminder?', answer: 'Briefly mention the invoice reference, outstanding balance and due date. Ask if payment has been arranged and offer to resend the invoice. Leave room for a recent payment or an accounting error.' },
      { question: 'What should a second payment reminder say?', answer: 'Refer to the invoice and earlier reminder, ask for a confirmed payment date and offer to resolve any issues. Check the latest payments and correspondence first.' },
      { question: 'Can I adapt this for my own business?', answer: 'Yes. Choose a formal or more direct tone, fill in only the information you need and edit every draft. Check your own payment terms and applicable rules.' },
      { question: 'Does the generator send emails?', answer: 'No. Your entries stay in the browser; you choose whether to copy a draft or open your email application. Review the recipient and payment status before sending.' },
    ],
    workflowHeading: 'Turn repeated reminders into one review queue',
    workflowBody: 'For businesses with several outstanding invoices, a shared tracker and a review queue can simplify follow-up. Stop when a payment or dispute is recorded, or when a customer responds.',
    workflowLink: 'See the overdue invoice follow-up use case',
    quoteLink: 'Following up on a quote instead? Try the quote generator.',
    mailSubject: 'Automate payment reminders',
    invoiceCta: 'Preparing payment reminders by hand every month?',
    invoiceCtaBody: 'WebElle can design a follow-up workflow around your existing accounting tools and spreadsheets, with payment checks and a draft-only approval step. We agree the scope together.',
    invoiceAsk: 'Ask about an invoice follow-up workflow',
    regional: 'For freelancers and small businesses. Choose your tone and check the agreed payment terms.',
  },
}

export const paymentReminderCopy = paymentReminderTopic
