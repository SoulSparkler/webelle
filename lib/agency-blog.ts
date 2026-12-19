import type { BlogPost } from "@/lib/blog"

const date = "2026-12-19"
type Article = Omit<BlogPost, "publishedAt" | "publishedAtISO" | "featured"> & { locale: "nl-NL" | "nl-BE" | "fr-FR" | "fr-BE" }
function article(post: Article): BlogPost {
  return { ...post, publishedAtISO: date, publishedAt: new Intl.DateTimeFormat(post.locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(date)), featured: true }
}

export const agencyBlogPosts: BlogPost[] = [
  article({
    slug: "ai-agent-maken-of-laten-bouwen-mkb",
    title: "AI-agent maken of laten bouwen? Zo begint het mkb",
    description: "Wat kan een AI-agent voor je bedrijf doen? Vergelijk zelf bouwen, automatiseren en maatwerk, met een eerlijk rekenvoorbeeld in euro’s.",
    excerpt: "Een AI-agent hoeft geen compleet digitaal personeelslid te zijn. Kies één terugkerende taak, bepaal wat hij mag doen en reken uit wanneer het loont.",
    category: "AI-agents",
    locale: "nl-NL",
    readingTime: "5 min",
    primaryCta: { href: "/#brief", label: "Vraag een voorstel voor jouw AI-agent" },
    secondaryCta: { href: "/use-cases/nl", label: "Bekijk praktijkvoorbeelden" },
    relatedSlugs: ["chatbot-website-of-ai-agent", "ai-automatisatie-kmo-offertes-mails"],
    content: `Een AI-agent is software die informatie gebruikt om binnen afgesproken grenzen een taak uit te voeren. Hij kan bijvoorbeeld binnenkomende aanvragen herkennen, de ontbrekende gegevens opzoeken en een conceptantwoord opstellen. Het verschil met een losse chat is dat je niet iedere keer zelf dezelfde instructies hoeft te typen.

Moet je als zzp’er of mkb’er nu zelf een AI-agent maken of er een laten bouwen? Dat hangt minder af van welk AI-model je gebruikt dan van het werk dat je wilt overdragen.

## Waarom juist nu?

Voorlopige [CBS-cijfers over 2026](https://www.cbs.nl/nl-nl/nieuws/2026/48/ai-gebruik-bedrijven-ruim-verdubbeld-sterkste-toename-in-mkb) laten zien dat 37% van de Nederlandse bedrijven met 2 tot 9 medewerkers AI gebruikt. Een jaar eerder was dat 15%. Dat betekent niet dat al die bedrijven zelfstandige AI-agents gebruiken. Veel beginnen juist met schrijven, informatie ordenen of documenten verwerken.

## Eerst kiezen: een agent of gewone automatisering?

- Een vaste regel werkt prima als de actie voorspelbaar is: zeven dagen na verzending van een offerte verschijnt een herinnering.
- Een AI-assistent is handig als tekst geïnterpreteerd moet worden: is dit een nieuwe aanvraag, een afwijzing of een vraag over een bestaande offerte?
- Een AI-agent wordt interessant als meerdere stappen samenkomen en context bepaalt welke toegestane stap volgt.

Voor veel kleine bedrijven is een combinatie van regels en één AI-taak eenvoudiger dan een ingewikkeld systeem van agents.

## Een AI-agent maken in vijf stappen

1. Kies één taak die regelmatig terugkomt. Bijvoorbeeld het opvolgen van offertes.
2. Schrijf op wanneer het proces start, welke gegevens nodig zijn en wanneer het stopt.
3. Maak een testlijst met fictieve aanvragen, inclusief dubbele berichten, ontbrekende prijzen en klanten die al hebben gereageerd.
4. Laat de agent een concept en een voorgestelde vervolgstap maken. Geef hem nog geen toestemming om te verzenden, afspraken te bevestigen of bedragen te wijzigen.
5. Meet een week lang hoeveel minuten je kwijt bent aan controleren en vergelijken met je oude werkwijze.

Een slimme eerste proef is de [gratis opvolgtool](/tools/follow-up-generator?lang=nl). Je ontvangt direct drie concepten, zonder klantgegevens aan een AI-dienst te hoeven sturen.

## Zelf bouwen of laten bouwen?

Zelf beginnen met een spreadsheet en een paar sjablonen is vaak voldoende bij een klein volume. Voor koppelingen met een mailbox, offerteprogramma of CRM heb je ook foutafhandeling, beheer en toegangsrechten nodig. Dan is maatwerk het overwegen waard. Vraag bij een leverancier wie de koppelingen onderhoudt en hoe je gegevens kunt exporteren als je wilt stoppen.

## Wat kost een AI-agent?

Een prijs hangt af van de taak, het aantal koppelingen, gebruikskosten, testen en onderhoud. Vraag altijd afzonderlijk naar de eenmalige bouwkosten en terugkerende kosten, en of btw inbegrepen is.

**Rekenvoorbeeld, geen WebElle-tarief:** stel dat een systeem €600 kost om in te richten, €30 per maand aan gebruik en onderhoud vraagt en netto twee uur per week bespaart. Bij €30 per uur is de vrijgekomen tijd circa €260 per maand waard. Na €30 maandkosten houd je ongeveer €230 aan theoretische tijdswaarde over. De €600 is dan na ongeveer 2,6 maanden terugverdiend in tijdswaarde, mits de aannames kloppen. Vrijgekomen tijd is geen gegarandeerde omzet.

## Veelgestelde vragen

### Heb ik programmeerkennis nodig?

Niet om de eerste taak en testgevallen te definiëren. Bij een betrouwbare koppeling met bestaande software kan technische hulp nuttig zijn.

### Mag een AI-agent zelf klanten mailen?

Dat hoeft absoluut niet. WebElle richt de eerste workflow bij voorkeur zo in dat jij ieder klantbericht goedkeurt.

### Is één agent genoeg?

Voor een eerste project meestal wel. Breid pas uit als je weet dat de oorspronkelijke taak goed werkt en de tijdwinst daadwerkelijk opweegt tegen het onderhoud.

Wil je niet zelf alle koppelingen uitzoeken? Vertel WebElle welke taak telkens blijft liggen en welke programma’s je al gebruikt. We bepalen samen of een eenvoudige regel, assistent of agent het beste past.`,
  }),
  article({
    slug: "chatbot-website-of-ai-agent",
    title: "Chatbot op je website of AI-agent: wat heb je echt nodig?",
    description: "Een chatbot voor je website, AI-agent of simpel contactformulier? Vergelijk de drie met praktische voorbeelden voor Nederlandse kleine bedrijven.",
    excerpt: "Meer chatberichten zijn niet automatisch meer klanten. Ontdek waar aanvragen verloren gaan en kies de lichtste oplossing die daadwerkelijk helpt.",
    category: "Klantenservice & leads",
    locale: "nl-NL",
    readingTime: "4 min",
    primaryCta: { href: "/#lead-desk", label: "Ontdek Lead Desk" },
    secondaryCta: { href: "/use-cases/nl/website-lead-triage-google-sheets", label: "Bekijk het aanvraagproces" },
    relatedSlugs: ["ai-agent-maken-of-laten-bouwen-mkb", "ai-automatisatie-kmo-offertes-mails"],
    content: `Een chatbot op je website is vooral nuttig wanneer bezoekers herhaaldelijk dezelfde vragen stellen. Een AI-agent kan verder gaan en bijvoorbeeld een aanvraag samenvatten of een conceptmail voorbereiden. Maar als je probleem is dat bestaande aanvragen in je inbox blijven liggen, levert een extra chatvenster niet vanzelf iets op.

## Waar verlies je aanvragen?

Denk aan de laatste tien mensen die contact opnamen. Konden ze de juiste informatie vinden? Kregen ze op tijd antwoord? Wist iemand wie het gesprek moest opvolgen? Is er een volgende actie vastgelegd?

Zo ontdek je welk onderdeel als eerste aandacht nodig heeft.

## Drie oplossingen, van eenvoudig naar uitgebreid

**Contactformulier met opvolging.** De bezoeker geeft naam, contactgegevens en een korte omschrijving. Een gezamenlijke lijst toont wie reageert en wanneer. Dit is vaak voldoende voor een hovenier, consultant of lokaal dienstenbedrijf.

**Chatbot voor veelgestelde vragen.** De bot haalt antwoorden uit een beperkte, goedgekeurde kennisbank, bijvoorbeeld openingstijden, leveringsgebied en retourneren. Bij twijfel of een persoonlijke vraag verwijst hij naar een medewerker.

**AI-agent voor aanvragen.** De software herkent welke dienst wordt gevraagd, noteert ontbrekende gegevens in een spreadsheet en stelt een antwoord voor. De ondernemer beoordeelt het concept en bepaalt zelf of er een afspraak of offerte volgt.

## Voorbeeld: een bezoeker vraagt een prijs voor tuinaanleg

Een bezoeker schrijft: “Wij willen volgend voorjaar de tuin laten doen. Kunnen jullie ook een terras aanleggen?”

Een chatbot kan laten weten welke diensten het bedrijf aanbiedt. Een agent kan daarnaast een nieuwe aanvraag in Lead Desk aanmaken en een conceptmail opstellen waarin hij vraagt naar de locatie, oppervlakte en gewenste planning. Hij hoort géén vierkantemeterprijs te verzinnen of te beloven wanneer het werk klaar is.

Een medewerker ziet alle informatie terug in één overzicht, controleert of het verzoek past en stuurt een antwoord.

## Zet deze vijf afspraken op papier

1. Welke vragen mag het systeem beantwoorden, en waar staan de goedgekeurde antwoorden?
2. Welke gegevens zijn echt nodig voor een aanvraag?
3. Wanneer wordt een vraag doorgestuurd naar een persoon?
4. Hoe voorkom je dubbele aanvragen of herinneringen na een reactie?
5. Wie werkt de informatie bij wanneer prijzen, openingstijden of diensten veranderen?

De [praktijkcase voor een inbox-assistent](/use-cases/nl/draft-only-inbox-copilot-faqs) laat zien hoe je begint met vijf veelgestelde vragen, zonder berichten automatisch te laten versturen.

## Zo meet je of het helpt

Houd twee weken bij hoeveel aanvragen binnenkomen, hoeveel tijd het kost om de eerste reactie te sturen en hoeveel aanvragen geen duidelijke vervolgstap hebben. Vergelijk na een proefperiode dezelfde indicatoren. Kijk ook naar foutieve conceptantwoorden: als je alles moet herschrijven, is het systeem nog niet goed genoeg.

## Veelgestelde vragen

### Werkt dit zonder CRM?

Ja. Een Google Sheet met beperkte toegangsrechten en een verantwoordelijke per aanvraag kan bij kleinere volumes voldoende zijn.

### Kan de chatbot Nederlands en Engels spreken?

Dat is mogelijk, maar test elke taal met eigen voorbeeldvragen en zorg dat het systeem ook in die taal weet wanneer het moet doorverwijzen.

### Wat als iemand gevoelige gegevens deelt?

Vraag bezoekers zulke informatie niet via een algemeen contactformulier of chatbot op te sturen. Beperk toegang en bewaartermijnen, en kies een passende veilige route voor gegevens die extra bescherming nodig hebben.

Wil je liever dat je aanvraag goed wordt opgevolgd dan dat je website simpelweg een extra chatbot krijgt? WebElle kan je helpen een overzichtelijk proces te bouwen met de tools die je al gebruikt.`,
  }),
  article({
    slug: "ai-automatisatie-kmo-offertes-mails",
    title: "AI-automatisatie voor je kmo: offertes en mails beter opvolgen",
    description: "Een praktische AI-automatisatie voor Vlaamse zelfstandigen en kmo's: volg offertes op, orden je mailbox en behoud de controle.",
    excerpt: "Tijdens een werf of klantenbezoek blijft administratie makkelijk liggen. Met één duidelijk proces haal je openstaande offertes en gemiste mails weer boven water.",
    category: "AI-automatisatie",
    locale: "nl-BE",
    translationKey: "be-quotes-inbox",
    readingTime: "5 min",
    primaryCta: { href: "/tools/follow-up-generator?lang=nl", label: "Maak gratis een offerte-opvolging" },
    secondaryCta: { href: "/#quote-chaser", label: "Bekijk Quote Chaser" },
    relatedSlugs: ["automatisation-ia-pme-belgique-devis-mails", "ai-agent-maken-of-laten-bouwen-mkb"],
    content: `Voor heel wat zelfstandigen in Vlaanderen is de eerste goede AI-automatisatie geen chatbot die alles kan, maar een overzicht van het werk dat blijft liggen. Denk aan een dakwerker die op de werf staat, een zelfstandig grafisch ontwerper die met een klant in gesprek is of een kleine installatiefirma met een gedeelde mailbox.

De recente [Statbel-cijfers](https://statbel.fgov.be/nl/nieuws/voortaan-gebruikt-bijna-een-op-de-twee-belgische-ondernemingen-artificiele-intelligentie) tonen dat 31,7% van de Belgische bedrijven met 2 tot 9 werkzame personen in 2026 minstens één AI-technologie gebruikt. Een jaar eerder ging het om 21,1%. De stap van een losse AI-tool naar een betrouwbaar werkproces is voor veel kleine ondernemingen nog een eigen project.

## Een concreet begin: de openstaande offertes

Verzamel in één tabel de klant, de offertedatum, het referentienummer, de status, de verantwoordelijke en de volgende opvolgdatum. Die tabel kan naast je bestaande offertesoftware staan. Je hoeft geen prijzen of klantgegevens over te typen die niet nodig zijn.

- Na drie dagen komt er een vriendelijk concept om te vragen of de offerte goed ontvangen is.
- Na zeven dagen volgt een vraag of het nuttig is de planning of aanpak te bespreken.
- Na veertien dagen beslis je of het dossier openblijft.

Deze timing is een voorbeeld, geen vaste regel. Vermijd extra contact zodra de klant gereageerd heeft, akkoord is gegaan, afgehaakt is of een afspraak gemaakt heeft.

## En de mails die tijdens de werf binnenkomen?

Laat een assistent berichten labelen als nieuwe aanvraag, bestaande klant, afspraakvraag of administratie. Hij kan ontbrekende gegevens aanduiden en, wanneer er genoeg informatie is, een conceptantwoord maken.

Een fictief voorbeeld: iemand vraagt of je dakisolatie uitvoert in Antwerpen, maar geeft geen adres of oppervlakte door. De assistent stelt voor om eerst de regio en het type dak te bevestigen. Hij belooft geen prijs en maakt geen afspraak zonder je akkoord.

## Werkt dit naast Peppol?

Je facturatieprogramma blijft de bron voor factuurreferenties en betaalstatus. Een status die zegt dat een e-factuur is afgeleverd, zegt niet automatisch dat ze betaald is. Laat een opvolgproces daarom eerst de administratie en de eventuele betaling controleren. De [praktijkcase voor openstaande facturen](/use-cases/nl/overdue-invoice-peppol-reminders) geeft een voorbeeld. Voor één losse factuur kun je direct een [betalingsherinnering maken](/tools/betalingsherinnering).

## Test de automatisatie voor ze echt draait

Gebruik fictieve klantgegevens en maak minstens vijf tests: een nieuwe aanvraag, een dubbel bericht, een reactie op de offerte, een ontbrekende prijs en een afgesloten dossier. Leg vast wat de assistent mag lezen, welke informatie hij mag bewaren en wie de fouten behandelt.

Begin in conceptmodus. Pas wanneer de voorgestelde acties consistent juist zijn, beslis je of een extra stap nodig is.

## Veelgestelde vragen

### Moet ik van boekhoud- of offertesoftware veranderen?

Nee, begin met de programma’s die je al hebt. Of een koppeling mogelijk is, hangt af van je software en toegangsrechten.

### Gaat AI in mijn plaats mailen?

Bij de aanpak van WebElle bereid je de berichten voor en geef je zelf akkoord voor verzending.

### Hoe begin ik zonder investering?

Probeer eerst de [gratis opvolgtool](/tools/follow-up-generator?lang=nl), kies Nederlands (BE / Vlaanderen) en gebruik een fictief dossier. Daarna kan je bepalen of het loont om het proces aan je mailbox en offertelijst te koppelen.`,
  }),
  article({
    slug: "automatisation-ia-pme-belgique-devis-mails",
    title: "Automatisation IA pour PME en Belgique : mieux suivre devis et e-mails",
    description: "Un premier projet IA pour indépendants et PME en Wallonie et à Bruxelles : suivre les devis, classer les mails et valider les réponses.",
    excerpt: "Pendant un chantier ou un rendez-vous client, les demandes s’accumulent. Organisez leur suivi sans changer tout votre système de travail.",
    category: "Automatisation IA",
    locale: "fr-BE",
    translationKey: "be-quotes-inbox",
    readingTime: "5 min",
    primaryCta: { href: "/tools/follow-up-generator?lang=fr", label: "Créer une relance gratuitement" },
    secondaryCta: { href: "/#quote-chaser", label: "Découvrir Quote Chaser" },
    relatedSlugs: ["ai-automatisatie-kmo-offertes-mails", "ia-agentique-c-est-quoi-pme"],
    content: `Pour beaucoup d’indépendants en Wallonie et à Bruxelles, le meilleur premier projet d’automatisation n’est pas un assistant capable de tout faire. Il s’agit plutôt de ne plus perdre de vue les demandes en attente. Pensez à un couvreur sur un chantier, un graphiste en rendez-vous ou une petite société d’installation qui utilise une boîte mail partagée.

Selon les chiffres récents de [Statbel](https://statbel.fgov.be/en/themes/enterprises/ict-usage-enterprises), 31,7 % des entreprises belges de 2 à 9 personnes utilisent au moins une technologie d’IA en 2026, contre 21,1 % en 2025. Passer d’un outil utilisé ponctuellement à une méthode fiable demande néanmoins du travail.

## Un premier cas concret : les devis en attente

Rassemblez dans un tableau le nom du client, la date d’envoi, la référence, le statut, le responsable et la date de la prochaine relance. Le tableau peut compléter votre logiciel de devis. Inutile de recopier les informations qui ne servent pas au suivi.

- À J+3, préparez un message aimable pour vérifier que le devis est bien arrivé.
- À J+7, proposez de discuter du planning ou d’un éventuel ajustement.
- À J+14, décidez s’il convient de garder le dossier ouvert.

Ce calendrier est un exemple, à adapter à la prestation. Arrêtez la séquence dès que le client répond, accepte, refuse ou réserve un rendez-vous.

## Et les e-mails reçus pendant le chantier ?

Un assistant peut distinguer les nouvelles demandes, les clients existants, les questions de planning et les messages administratifs. Il relève les précisions manquantes et prépare un brouillon lorsque les informations sont suffisantes.

Exemple fictif : un particulier demande si vous isolez des toitures à Namur, mais ne précise ni la surface ni le type de toit. L’assistant prépare une demande de précisions. Il ne communique aucun prix inventé et ne fixe pas de rendez-vous sans votre validation.

## Est-ce compatible avec Peppol ?

Votre logiciel de facturation reste la référence pour les numéros de facture et les paiements. La confirmation de réception d’une facture électronique ne signifie pas qu’elle a été réglée. Avant une relance, vérifiez l’état réel du règlement dans votre comptabilité. Consultez notre [cas pratique sur les factures impayées](/use-cases/fr/overdue-invoice-peppol-reminders). Pour une facture, essayez le [générateur de relance de facture impayée](/tools/relance-facture-impayee).

## Testez avant de mettre en service

Utilisez des données fictives et prévoyez au moins cinq scénarios : une nouvelle demande, un doublon, une réponse au devis, un prix manquant et un dossier clôturé. Définissez les informations auxquelles l’assistant peut accéder, la manière de les conserver et le responsable du traitement des erreurs.

Commencez par des brouillons seulement. Vous déciderez ensuite si une étape supplémentaire mérite d’être automatisée.

## Questions fréquentes

### Dois-je changer de logiciel de devis ou de comptabilité ?

Non. Commencez avec les programmes déjà utilisés. Les possibilités de connexion dépendent de votre logiciel et de ses droits d’accès.

### L’IA va-t-elle envoyer des e-mails à ma place ?

Avec l’approche de WebElle, les messages sont préparés pour que vous puissiez les vérifier avant tout envoi.

### Comment tester sans investir ?

Essayez le [générateur gratuit](/tools/follow-up-generator?lang=fr) en sélectionnant Français (BE) et en utilisant un dossier fictif. Vous pourrez ensuite décider si connecter ce processus à votre boîte mail et à votre liste de devis vaut la peine.`,
  }),
  article({
    slug: "ia-agentique-c-est-quoi-pme",
    title: "IA agentique : c’est quoi et à quoi sert un agent IA pour une PME ?",
    description: "Comprendre l’IA agentique sans jargon : différences entre chatbot, automatisation et agent IA, exemples pour TPE et PME et conseils de démarrage.",
    excerpt: "L’agent IA n’est pas simplement un chatbot plus puissant. Il peut exécuter des étapes définies, à condition de fixer précisément ses limites.",
    category: "Agents IA",
    locale: "fr-FR",
    readingTime: "5 min",
    primaryCta: { href: "/use-cases/fr", label: "Voir des cas pratiques pour votre entreprise" },
    secondaryCta: { href: "/#brief", label: "Parler de votre projet IA" },
    relatedSlugs: ["ia-excel-automatiser-administratif-tpe", "automatisation-ia-pme-belgique-devis-mails"],
    content: `L’IA agentique désigne une approche dans laquelle un système observe une situation, choisit parmi des actions autorisées et enchaîne plusieurs étapes pour atteindre un objectif défini. Dans une petite entreprise, cela peut être aussi simple que de lire une demande de devis, de repérer des informations manquantes et de préparer une réponse.

Il n’est pas nécessaire de lui confier la gestion de l’entreprise. La bonne question est : quelle petite tâche peut-il nous aider à terminer correctement ?

## Pourquoi parle-t-on autant d’agents IA ?

Le [baromètre France Num 2026](https://www.francenum.gouv.fr/guides-et-conseils/strategie-numerique/comprendre-le-numerique/barometre-france-num-2026-le) indique que quatre TPE et PME sur dix utilisent désormais au moins une solution d’intelligence artificielle. Les outils conversationnels, le traitement de documents et l’automatisation font partie des usages observés. Cela ne veut pas dire que quatre entreprises sur dix ont installé des agents autonomes.

## Chatbot, automatisation ou agent IA ?

**Chatbot :** vous posez une question et obtenez une réponse. Il peut par exemple expliquer les horaires d’un commerce à partir d’informations validées.

**Automatisation classique :** une règle déclenche une action prévisible. Lorsqu’un formulaire est rempli, une nouvelle ligne est créée dans un tableau.

**Agent IA :** il peut interpréter la demande puis sélectionner une étape parmi celles que vous lui avez autorisées. Par exemple, il identifie un devis en attente de réponse et propose un message adapté à la conversation.

Dans la pratique, mélanger des règles simples avec une seule étape d’IA est souvent plus facile à maîtriser que de créer un système entièrement autonome.

## Trois exemples pour les indépendants et TPE

### Un artisan qui oublie de relancer ses devis

Un processus relève les devis dont le statut est encore ouvert. L’agent prépare une relance pour ceux qui n’ont pas reçu de réponse. Dès que le client répond ou prend rendez-vous, les relances s’arrêtent. Vous relisez le texte avant de l’envoyer. Testez le principe avec notre [générateur de relances gratuit](/tools/follow-up-generator?lang=fr).

### Une petite boutique qui répond toujours aux mêmes questions

L’assistant consulte une fiche contenant les réponses approuvées aux questions sur les horaires, le retrait, les livraisons ou les retours. En cas d’incertitude, il demande à un membre de l’équipe de prendre le relais.

### Un consultant qui passe sa soirée à reprendre ses notes

À partir de notes validées, l’assistant propose un compte rendu et une liste d’actions. Il signale les délais ou tarifs qui ne figurent pas dans les notes, au lieu de les inventer.

## Combien coûte un agent IA ?

Le prix dépend des outils à connecter, des données nécessaires, du volume, des tests et du suivi technique. Demandez un devis qui distingue les frais ponctuels des éventuels frais mensuels. Pour quelques demandes par mois, un simple tableau avec des modèles de réponse peut être plus judicieux qu’un agent sur mesure.

## Comment démarrer sans perdre le contrôle ?

1. Choisissez une tâche récurrente ayant un résultat précis.
2. Décrivez le cas normal, les exceptions et les situations où l’agent doit s’arrêter.
3. Utilisez des exemples fictifs pour tester.
4. Limitez les droits de l’assistant à ce dont il a besoin.
5. Mesurez les erreurs et le temps de relecture avant de décider d’étendre le système.

## Questions fréquentes

### Un agent IA remplace-t-il un salarié ?

Non, ce n’est ni une nécessité ni une promesse raisonnable. Il peut contribuer à une partie bien délimitée du travail.

### Peut-il fonctionner avec mes outils habituels ?

C’est possible si les outils permettent une connexion adaptée. L’accès à la messagerie ou à la comptabilité doit être étroitement contrôlé.

### Est-il capable de décider seul ?

Son autonomie dépend des limites que vous fixez. Pour un premier projet, WebElle recommande les brouillons et les actions soumises à votre validation.`,
  }),
  article({
    slug: "ia-excel-automatiser-administratif-tpe",
    title: "IA pour Excel et Google Sheets : automatiser l’administratif d’une TPE",
    description: "Organisez vos demandes, devis et factures dans un tableau avec des automatisations simples et des brouillons IA à valider.",
    excerpt: "Pas besoin d’un CRM complexe pour commencer. Transformez un tableau existant en liste de suivi fiable, puis ajoutez l’IA là où elle est vraiment utile.",
    category: "Outils & administration",
    locale: "fr-FR",
    readingTime: "5 min",
    primaryCta: { href: "/#lead-desk", label: "Découvrir Lead Desk" },
    secondaryCta: { href: "/use-cases/fr/website-lead-triage-google-sheets", label: "Voir le cas pratique" },
    relatedSlugs: ["ia-agentique-c-est-quoi-pme", "automatisation-ia-pme-belgique-devis-mails"],
    content: `Vous utilisez Excel ou Google Sheets pour suivre les clients, les devis et les tâches administratives ? Avant de remplacer votre organisation par un outil plus compliqué, commencez par rendre ce tableau exploitable. L’intelligence artificielle peut ensuite vous aider à interpréter les textes et à préparer les réponses, tandis que des règles simples gèrent les dates et les statuts.

## Le bon tableau ne contient pas tout

Pour le suivi des demandes commerciales, commencez par sept colonnes : identifiant, date, client, prestation demandée, statut, responsable et prochaine action. Réservez une colonne séparée aux notes utiles. Évitez les informations personnelles qui ne sont pas nécessaires.

Utilisez quelques statuts clairs : nouvelle demande, précisions attendues, devis envoyé, accepté, refusé et clôturé. Un fichier où l’on écrit les phases de vingt façons différentes sera plus difficile à automatiser.

## Trois tâches à automatiser sans IA

1. Créer une ligne à partir d’un formulaire, avec une date et un identifiant unique.
2. Afficher les demandes qui restent sans action après le délai défini.
3. Retirer automatiquement de la liste des relances les devis acceptés, refusés ou clôturés.

Ces règles sont prévisibles. Elles n’ont pas besoin d’un modèle de langage. Vous pouvez les tester en modifiant les dates et les statuts dans une copie du tableau.

## Où l’IA apporte-t-elle quelque chose ?

Quand une demande arrive par e-mail, les informations ne sont pas toujours présentées de la même façon. L’assistant peut en extraire une description, repérer un élément manquant et préparer un brouillon. Une personne vérifie la proposition avant de la reprendre dans le dossier.

Exemple fictif : « Bonjour, je cherche quelqu’un pour refaire notre site et ajouter une réservation en ligne au printemps. »

Le résultat attendu n’est pas un devis complet. C’est une catégorie, création de site, et deux questions à poser au client : quel est le site actuel ? Quel type de réservation souhaitez-vous proposer ?

## Et pour les pièces administratives ?

Un autre tableau peut suivre la réception des justificatifs par mois et signaler les documents manquants. Les montants, paiements et écritures restent à vérifier dans le logiciel de comptabilité. L’assistant peut suggérer une catégorie à vérifier, pas certifier une écriture ou produire une déclaration fiscale en votre nom.

Notre [cas pratique sur les routines administratives](/use-cases/fr/repeatable-admin-workflows-solo-consultants) propose une méthode pour les comptes rendus, les propositions et la préparation des pièces de TVA.

## Commencez avec une copie fictive

Créez dix lignes de test. Vérifiez le comportement en cas de doublon, de date manquante, de client qui répond à une relance ou de retour en arrière d’un statut. Si l’assistant ne comprend pas une demande, il doit la signaler et non inventer les éléments manquants. Protégez le tableau par des droits d’accès et n’utilisez pas des coordonnées réelles dans des outils non approuvés.

## Questions fréquentes

### Faut-il acheter un abonnement d’IA pour Excel ?

Pas pour mettre en place les premières règles de suivi. Les fonctions natives des tableurs suffisent souvent. Un service supplémentaire peut devenir utile pour le traitement de textes ou les connexions avec d’autres outils.

### L’IA peut-elle remplir et envoyer mes factures ?

Un logiciel de facturation adapté reste nécessaire. On peut préparer les données à contrôler, mais les informations de facturation, le statut du règlement et l’envoi doivent suivre votre processus validé.

### Comment savoir si ça vaut le coup ?

Mesurez le nombre de demandes oubliées et le temps net passé à les traiter avant et après le test. Soustrayez le temps de contrôle et de maintenance. N’ajoutez pas un agent si une règle plus simple résout le problème.

WebElle peut vous aider à relier le formulaire, le tableau et les brouillons de réponse dans un seul processus, sans vous obliger à changer toute votre organisation.`,
  }),
]
