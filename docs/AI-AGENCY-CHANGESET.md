# WebElle agency homepage and direct email enquiries

## Scope

- Keep the existing WebElle wordmark, lavender Elle mascot, display typography and color system.
- Present Quote Chaser, Lead Desk and Inbox Copilot as made-to-order starting points. Quote scope, pricing and timeline individually; no automatic purchase or booking.
- Use the sample-data demo and optional Elle project adviser to help the visitor prepare a brief.
- Offer an email draft to hello@webelle.store, with the selected service, task, tools, optional deadline, adviser answers, business name and optional preferred reply email.
- Use a visible copyable full brief for long messages because mail clients vary in the length of mailto links they accept.
- Do not claim a draft is a sent or received enquiry. A visitor reviews and presses Send in their email app. No automated contact-list upload, project delivery endpoint, SMTP credentials or SendFox required.
- Newsletter automatic subscriptions are paused; the page and existing result view offer an explicit email request for future updates. The old newsletter and SendFox API paths return 410 instead of attempting an obsolete integration. Quiz results are accessible directly, without an email gate.
- The existing kit checkout links, individual blog posts and /elle coach remain intact.

## Development

```sh
pnpm install --frozen-lockfile
pnpm test:intake
pnpm typecheck
pnpm build
pnpm dev
```

Node 24 runs the TypeScript-loading unit tests. The optional smoke test needs Python Playwright and Chromium. Run a built local site on port 3039 with OPENROUTER_API_KEY unset, then:

```sh
python3 tests/smoke-intake.py
```

These tests verify the fixed recipient, encoded subject/body, optional reply email, long brief fallback, guided adviser, layout and legacy routes. No email is sent in testing. The local browser smoke test uses synthetic contact data and blocks external traffic.

The optional live adviser uses the existing server-side OPENROUTER_API_KEY; when unavailable, guided questions remain available. The adviser never sends a message or makes commitments. No additional key is needed for mailto.

## Conversion measurement

The existing analytics integration records agency_quote_cta and agency_email_draft with offer and source only. Email draft events do not prove an email was sent or a lead was received. Count actual enquiries and accepted projects separately. Confirm custom event availability on the hosting plan.

## Future automation

A private, authenticated email-driven workflow can process received briefs after an owner has approved the integration and controls. The website itself does not connect to such a workflow. Visitor text is untrusted data; no automated external commitments, contacts, pricing, payments or sending should be enabled without review.
