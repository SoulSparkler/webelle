import type { Lang } from "@/lib/use-cases-types"

export const metaAdsOffer = "Meta Ads & tracking" as const
export const metaAdsPath = (lang: Lang) => lang === "en" ? "/meta-ads" : "/meta-ads/" + lang

type Section = { title: string; description: string; items: string[] }
type AdsCopy = {
  title: string; description: string; headline: string; intro: string; action: string; email: string
  markets: string; flowTitle: string; flow: { title: string; detail: string }[]
  servicesTitle: string; services: Section[]; processTitle: string; process: { title: string; detail: string }[]
  privacyTitle: string; privacy: string; faqTitle: string; faq: { q: string; a: string }[]
  briefTitle: string; brief: string; priceNote: string; subject: string; emailBody: string
}
export const adsCopy: Record<Lang, AdsCopy> = {
 en: {
  title: "Meta Ads, Meta Pixel & conversion tracking",
  description: "Facebook and Instagram ad campaigns, Meta Pixel, Google Tag Manager and conversion tracking for small businesses in the Netherlands, Belgium and France.",
  headline: "Make your ads count.",
  intro: "WebElle helps small businesses run Facebook and Instagram ads and understand what happens after someone clicks. From campaign planning to tested conversion tracking, we keep the setup clear and the decisions yours.",
  action: "Request a project quote", email: "Email WebElle", markets: "For small businesses in the Netherlands, Belgium & France",
  flowTitle: "From ad to actual enquiry",
  flow: [
   { title: "Meta Ads", detail: "Facebook & Instagram campaigns" },
   { title: "Your website", detail: "A relevant landing page or enquiry form" },
   { title: "Conversion tracking", detail: "Tested lead, booking or purchase events" },
   { title: "Clear reporting", detail: "Spend, results and the next decision" },
  ],
  servicesTitle: "What we can help with",
  services: [
   { title: "Meta Ads campaigns", description: "Reach potential customers with a campaign built around one clear goal.", items: ["Campaign and audience setup in your own ad account", "Ad copy, creative variations and structured tests", "Budget planning, launch review and ongoing optimisation by agreement"] },
   { title: "Tags & conversion tracking", description: "Know which meaningful actions your website can measure, and verify that the setup works.", items: ["Meta Pixel and Google Tag Manager setup or audit", "GA4 event setup, campaign tags and conversion definitions", "Meta Conversions API and event deduplication where appropriate"] },
   { title: "Audit & reporting", description: "Find the gaps between ad clicks, enquiries and sales before investing more.", items: ["Review existing tags, triggers and duplicate or missing events", "Test consent choices and conversion events before publication", "Readable reporting and practical next steps"] },
  ],
  processTitle: "How we work",
  process: [
   { title: "Agree on one outcome", detail: "Tell us what you sell, who you want to reach, and what a valuable result is: an enquiry, a booking or a completed purchase." },
   { title: "Set up & test", detail: "We agree on campaign settings, costs and measurement. Where applicable, we test tags and consent choices with sample actions before launch." },
   { title: "Review & improve", detail: "We review available results with you, suggest changes and agree on the next step. No campaign or budget change without your approval." },
  ],
  privacyTitle: "Measurement with privacy in mind",
  privacy: "We review your consent tool and tracking purposes, limit the data shared and configure advertising tags to respect the required consent choices. Server-side tracking is not a way to bypass consent. The precise setup depends on your website, tools and applicable requirements; we do not promise blanket legal compliance.",
  faqTitle: "Frequently asked questions",
  faq: [
   { q: "Can you set up tracking without managing my ads?", a: "Yes. Ask for a standalone tag and conversion tracking project, an existing setup audit or ongoing campaign support." },
   { q: "Do you work with Facebook and Instagram?", a: "Yes, campaigns can run across Meta placements, depending on the objective, available creative and audience." },
   { q: "Do I need both Meta Pixel and Google Tag Manager?", a: "Not necessarily. Meta Pixel measures selected website activity for Meta; Tag Manager helps organise and control tags. We choose the simplest setup that meets your needs." },
   { q: "Can you guarantee sales or a particular return on ad spend?", a: "No. Campaign outcomes depend on the offer, audience, website, competition, budget and measurement limitations. We agree on the plan and evaluate the results." },
   { q: "What does this cost?", a: "We quote setup, optional management and any software separately. Advertising spend is separate and stays under your control." },
  ],
  briefTitle: "Let's talk about your campaign.",
  brief: "Tell us your website, what you are selling, your main goal, existing tracking and planned budget. We can recommend a focused first project.",
  priceNote: "You approve the scope and fees first. Ad spend is separate; no automatic purchase or campaign launch.",
  subject: "WebElle project request: Meta Ads & tracking",
  emailBody: "Hello WebElle,\n\nI would like to discuss Meta Ads and/or tracking.\n\nWebsite:\nMain goal:\nExisting ad or tracking setup:\nIndicative ad budget (EUR):\n\nThank you!",
 },
 nl: {
  title: "Meta Ads, Meta Pixel & conversietracking laten instellen",
  description: "WebElle helpt zzp’ers en mkb in Nederland en kmo’s in België met Facebook- en Instagram-advertenties, Meta Pixel, Google Tag Manager en conversietracking.",
  headline: "Haal meer uit je advertenties.",
  intro: "Adverteren op Facebook en Instagram is één ding. Weten welke advertenties aanvragen, afspraken of verkopen opleveren is iets anders. WebElle helpt je met campagnes én een betrouwbare, geteste meetinrichting.",
  action: "Vraag een offerte aan", email: "Mail WebElle", markets: "Voor zzp’ers, mkb en kmo’s in Nederland, België en Frankrijk",
  flowTitle: "Van advertentie naar aanvraag",
  flow: [
   { title: "Meta Ads", detail: "Campagnes op Facebook en Instagram" },
   { title: "Jouw website", detail: "Een passende landingspagina of aanvraagformulier" },
   { title: "Conversietracking", detail: "Geteste aanvragen, boekingen of aankopen" },
   { title: "Helder overzicht", detail: "Budget, resultaten en de volgende stap" },
  ],
  servicesTitle: "Waar we je bij helpen",
  services: [
   { title: "Meta Ads-campagnes", description: "Bereik potentiële klanten met een campagne rond een duidelijk doel.", items: ["Campagnes en doelgroepen in je eigen advertentieaccount", "Advertentieteksten, creatieve varianten en gerichte tests", "Budgetplanning, controle vóór lancering en optimalisatie op afspraak"] },
   { title: "Tags & conversietracking", description: "Breng in kaart welke acties je website kan meten en test of de inrichting werkt.", items: ["Meta Pixel en Google Tag Manager instellen of controleren", "GA4-events, campagnetags en conversies definiëren", "Meta Conversions API en ontdubbeling van events waar passend"] },
   { title: "Audit & rapportage", description: "Ontdek waar metingen ontbreken tussen advertentieklikken, aanvragen en verkopen.", items: ["Controle op tags, triggers en dubbele of ontbrekende events", "Toestemmingskeuzes en conversies testen vóór publicatie", "Duidelijke rapportage en praktische verbeterpunten"] },
  ],
  processTitle: "Zo werken we",
  process: [
   { title: "Kies één doel", detail: "Vertel wat je aanbiedt, wie je wilt bereiken en wat een waardevol resultaat is: een aanvraag, afspraak of aankoop." },
   { title: "Instellen en testen", detail: "We spreken campagne-instellingen, kosten en metingen af. Waar van toepassing testen we tags en toestemmingskeuzes met fictieve acties." },
   { title: "Bekijken en verbeteren", detail: "We bespreken de beschikbare resultaten, stellen verbeteringen voor en spreken de volgende stap af. Geen campagne- of budgetwijziging zonder jouw akkoord." },
  ],
  privacyTitle: "Tracking met aandacht voor privacy",
  privacy: "We bekijken je cookiebanner en meetdoelen, beperken de gedeelde gegevens en stellen advertentietags zo in dat ze de vereiste toestemmingskeuzes respecteren. Server-side tracking is geen manier om toestemming te omzeilen. De precieze inrichting hangt af van je website, tools en toepasselijke vereisten; we geven geen algemene juridische conformiteitsgarantie.",
  faqTitle: "Veelgestelde vragen",
  faq: [
   { q: "Kunnen jullie alleen mijn Meta Pixel of Tag Manager instellen?", a: "Ja. Vraag een los trackingproject, een audit van je bestaande tags of hulp bij doorlopend advertentiebeheer aan." },
   { q: "Doen jullie Facebook- én Instagram-advertenties?", a: "Ja, we kunnen campagnes op Meta-plaatsingen inzetten, afhankelijk van je doel, beschikbare advertentiemateriaal en doelgroep." },
   { q: "Heb ik Meta Pixel én Google Tag Manager nodig?", a: "Niet per se. Pixel meet gekozen websiteacties voor Meta; Tag Manager helpt tags te organiseren en aan te sturen. We kiezen de eenvoudigste passende inrichting." },
   { q: "Garanderen jullie omzet of een bepaalde ROAS?", a: "Nee. Resultaten hangen onder andere af van je aanbod, doelgroep, website, concurrentie, budget en meetbeperkingen. We spreken een plan af en evalueren de resultaten." },
   { q: "Wat kost het?", a: "We offreren inrichting, eventueel beheer en eventuele software afzonderlijk. Advertentiebudget staat los van onze vergoeding en blijft onder jouw controle." },
  ],
  briefTitle: "Laten we jouw campagne bespreken.",
  brief: "Vertel ons over je website, je aanbod, je doel, bestaande tracking en het geplande budget. We kunnen een gericht eerste project voorstellen.",
  priceNote: "Jij keurt de scope en kosten vooraf goed. Advertentiebudget staat los van onze vergoeding; er wordt niets automatisch gekocht of gelanceerd.",
  subject: "WebElle offerteaanvraag: Meta Ads & tracking",
  emailBody: "Hallo WebElle,\n\nIk wil graag Meta Ads en/of tracking bespreken.\n\nWebsite:\nBelangrijkste doel:\nBestaande advertenties of tracking:\nIndicatief advertentiebudget (EUR):\n\nBedankt!",
 },
 fr: {
  title: "Meta Ads, Pixel Meta et suivi des conversions",
  description: "Campagnes Facebook et Instagram, Pixel Meta, Google Tag Manager et suivi des conversions pour indépendants, TPE et PME en France et en Belgique.",
  headline: "Des publicités qui comptent.",
  intro: "Lancer une publicité sur Facebook ou Instagram ne suffit pas. WebElle vous aide à préparer vos campagnes et à comprendre ce qui se passe après le clic : demandes, rendez-vous ou achats. Vous gardez la main.",
  action: "Demander un devis", email: "Écrire à WebElle", markets: "Pour les indépendants et PME en France, en Belgique et aux Pays-Bas",
  flowTitle: "De la publicité à la demande client",
  flow: [
   { title: "Meta Ads", detail: "Campagnes Facebook et Instagram" },
   { title: "Votre site", detail: "Page de destination ou formulaire adapté" },
   { title: "Suivi des conversions", detail: "Demandes, réservations ou achats testés" },
   { title: "Un bilan clair", detail: "Dépenses, résultats et prochaine décision" },
  ],
  servicesTitle: "Nos prestations",
  services: [
   { title: "Campagnes Meta Ads", description: "Touchez des clients potentiels avec une campagne construite autour d’un objectif précis.", items: ["Configuration des campagnes et audiences dans votre compte", "Textes publicitaires, variantes créatives et tests structurés", "Préparation du budget, validation avant lancement et optimisation selon accord"] },
   { title: "Balises & suivi des conversions", description: "Identifiez les actions utiles à mesurer sur votre site et vérifiez le fonctionnement des balises.", items: ["Installation ou audit du Pixel Meta et de Google Tag Manager", "Configuration des événements GA4, paramètres de campagne et conversions", "API Conversions de Meta et déduplication des événements si pertinent"] },
   { title: "Audit & reporting", description: "Repérez les lacunes entre les clics, les demandes et les ventes avant d’investir davantage.", items: ["Contrôle des balises, déclencheurs et événements manquants ou doublons", "Test des choix de consentement et conversions avant publication", "Bilan lisible et pistes d’amélioration concrètes"] },
  ],
  processTitle: "Notre méthode",
  process: [
   { title: "Définir un objectif", detail: "Expliquez-nous votre offre, votre clientèle et le résultat recherché : une demande, un rendez-vous ou un achat." },
   { title: "Configurer et tester", detail: "Nous convenons des paramètres, des coûts et des mesures. Si nécessaire, nous testons les balises et le consentement avec des actions fictives." },
   { title: "Analyser et améliorer", detail: "Nous examinons les résultats disponibles, proposons des ajustements et convenons de la suite. Aucun changement de campagne ou de budget sans votre accord." },
  ],
  privacyTitle: "Une mesure attentive à la vie privée",
  privacy: "Nous examinons votre gestionnaire de consentement et les finalités de mesure, limitons les données partagées et configurons les balises publicitaires pour respecter les choix de consentement requis. Le suivi côté serveur ne contourne pas le consentement. La configuration dépend de votre site, des outils et des règles applicables ; aucune conformité juridique générale n’est garantie.",
  faqTitle: "Questions fréquentes",
  faq: [
   { q: "Pouvez-vous installer les balises sans gérer mes campagnes ?", a: "Oui. Demandez une prestation de suivi des conversions, un audit de l’installation existante ou un accompagnement publicitaire." },
   { q: "Gérez-vous Facebook et Instagram ?", a: "Oui, les campagnes peuvent utiliser les placements Meta selon l’objectif, les créations disponibles et l’audience." },
   { q: "Ai-je besoin du Pixel Meta et de Google Tag Manager ?", a: "Pas nécessairement. Le Pixel mesure certaines actions du site pour Meta ; Tag Manager facilite la gestion des balises. Nous choisissons une solution adaptée et simple." },
   { q: "Garantissez-vous des ventes ou un retour publicitaire ?", a: "Non. Les résultats dépendent notamment de l’offre, de l’audience, du site, de la concurrence, du budget et des limites de mesure. Nous convenons d’un plan et évaluons les résultats." },
   { q: "Quel est le tarif ?", a: "Nous chiffrons séparément la mise en place, la gestion éventuelle et les logiciels nécessaires. Le budget publicitaire est distinct et reste sous votre contrôle." },
  ],
  briefTitle: "Parlons de votre campagne.",
  brief: "Indiquez-nous votre site, votre offre, votre objectif, le suivi existant et le budget prévu. Nous pourrons vous proposer un premier projet ciblé.",
  priceNote: "Vous validez le périmètre et les honoraires au préalable. Le budget publicitaire est distinct ; aucun achat ni lancement automatique.",
  subject: "Demande de devis WebElle : Meta Ads et suivi",
  emailBody: "Bonjour WebElle,\n\nJe souhaite discuter de Meta Ads et/ou du suivi des conversions.\n\nSite web :\nObjectif principal :\nCampagnes ou suivi existants :\nBudget publicitaire indicatif (EUR) :\n\nMerci !",
 },
}
