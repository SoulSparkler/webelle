# Elle: daily use-case publishing

Add one new file at `content/use-cases/<slug>.json`. Use lowercase ASCII kebab-case, unique and stable across languages. Copy one of the five starter cases and replace all content, including dates. The exact contract is `content/use-cases/schema.json`; every entry requires all three `en`, `nl`, `fr` blocks. The JSON Schema enumerates industries, problems, regions and offers. Use ISO dates (YYYY-MM-DD), numeric estimated weekly hours and indicative EUR setup cost. All estimates are illustrative, not guaranteed or advertised prices. Do not invent measured savings, customer stories or sources.

Use natural Dutch for NL/Flanders, natural French for France/Wallonia/Brussels, and plain English. Include local nuance, actionable steps, the human review/stop condition, fictional example output and 2–3 FAQs. Do not publish personal information, invented references, legal/tax/medical advice or unsupported compliance claims. Source links are optional; verify before adding. Keep dates and all translations synchronized when updating an entry. Never change an existing slug without a redirect.

Run from repository root:

```sh
npm run validate:use-cases
npm run typecheck
npm run test:follow-up
npm run build
```

The dependency-free validator reads the same strict schema (supported keywords: type, enum, required, additionalProperties, properties, items, min/max items, uniqueItems, pattern, min/max length, minimum, date/URI format and local refs). It checks filenames and date order too. Commit only after checks pass and human editorial review. Each new JSON automatically becomes three static detail pages during the next build, updates each directory and sitemap, and gets reciprocal hreflang plus x-default. No React edits needed. Deploy only through the normal approved hosting workflow.

## Optional hosting configuration

- `NEXT_PUBLIC_BEEHIIV_EMBED_URL`: HTTPS beehiiv official embed URL, copied from the publication dashboard. Consent starts unchecked and the third-party iframe is loaded only after consent. Configure the publication for double opt-in, unsubscribe links, consent records, preferred language and its privacy notice. The external embed must collect the subscription and its consent; verify live end-to-end before advertising signup. With no URL, the form opens an email request and does not claim signup. WebElle must confirm consent and maintain a one-click unsubscribe mechanism before sending newsletters.
- `NEXT_PUBLIC_STRIPE_PRO_PACK_URL`: HTTPS buy.stripe.com payment link for an actual €9 one-time pack. Only set when the pack, delivery, terms and refund handling are ready. No checkout or product is created by this code.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`: optional domain registered in Plausible. No script or custom events without this value. Events contain only fixed actions, language, mode or offer; no client names, message text, email or amount. Existing Vercel analytics remains in place. Review both analytics configurations and privacy notice before enabling.
All variables are public, not secrets. Redeploy after editing them.

## Generator

No API, storage or submissions. Templates produce drafts within the browser. Quote cadence is day 3/7/14; invoice cadence is an illustrative 1/7/14 days after due date, not legal advice. The overdue day count is used to infer due date. Final requested date is illustrative and must be reviewed. Change any inputs to regenerate drafts; edited previews are reset. Copy messages, short separate template variants or a tab-separated tracker row; when the sequence has elapsed, the next follow-up date is blank. The email action leaves recipient blank. Users must review previous reminders, actual payment status, and applicable terms. Never auto-send.

## Smoke checks

Visit /use-cases, /use-cases/en, /use-cases/nl, /use-cases/fr and a detail slug in each. Check filters, same-topic language switch, FAQ and email CTA. Visit /tools/follow-up-generator?lang=nl and switch region, tone, invoice/quote, edit and copy. Test the fallback newsletter consent and configured embed separately. Verify sitemap.xml includes all 15 starter details and language variants.
