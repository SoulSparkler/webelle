"""Optional local-only payment reminder page smoke test (Python Playwright + Chromium).

Start the built Next app locally on port 3039. No emails or external requests are sent.
"""
import os
from urllib.parse import urlparse, parse_qs
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright

base = os.environ.get("WEBELLE_TEST_ORIGIN", "http://127.0.0.1:3039").rstrip("/")
assert urlparse(base).hostname in ("127.0.0.1", "localhost")
canonical_base = "https://webelle.store"
paths = {"en": "/tools/payment-reminder", "nl": "/tools/betalingsherinnering", "fr": "/tools/relance-facture-impayee"}
checks = {
    "nl": dict(h1="Betalingsherinnering: voorbeeld en gratis generator", client="Naam klant", amount="Bedrag (€)",
               ref="Referentie (optioneel)", days="Dagen na vervaldatum", subject="Onderwerp", body="Bericht",
               region="Taal & regio", region_value="nl-BE", mail="Open e-mailconcept", cta="Vraag een voorstel voor factuuropvolging"),
    "fr": dict(h1="Relance de facture impayée : modèle de mail gratuit", client="Nom du client", amount="Montant (€)",
               ref="Référence (facultative)", days="Jours de retard", subject="Objet", body="Message",
               region="Langue et région", region_value="fr-BE", mail="Ouvrir un brouillon", cta="Demander un devis pour automatiser le suivi"),
    "en": dict(h1="Payment reminder email: free template and generator", client="Client name", amount="Amount (€)",
               ref="Reference (optional)", days="Days overdue", subject="Subject", body="Message",
               region="Language & region", region_value="en", mail="Open email draft", cta="Ask about an invoice follow-up workflow"),
}
launch = {"args": ["--no-sandbox", "--disable-gpu"]}
if os.environ.get("CHROME_PATH"):
    launch["executable_path"] = os.environ["CHROME_PATH"]
    if os.environ.get("CHROME_SINGLE_PROCESS") == "1":
        launch["args"] += ["--single-process", "--no-zygote"]

with sync_playwright() as pw:
    for lang, width in [("nl", 390), ("fr", 390), ("nl", 1440), ("fr", 1440), ("en", 1440)]:
        browser = pw.chromium.launch(**launch)
        try:
            page = browser.new_page(viewport={"width": width, "height": 900})
            page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
            page.set_default_timeout(5000)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            assert page.goto(base + paths[lang], wait_until="networkidle").status == 200
            labels = checks[lang]
            assert page.locator("h1").count() == 1
            assert page.locator("h1").inner_text().lower() == labels["h1"].lower()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "horizontal overflow"
            assert page.locator('link[rel="canonical"]').get_attribute("href") == canonical_base + paths[lang]
            for key, code in [("en", "en"), ("nl", "nl-NL"), ("fr", "fr-FR"), ("nl", "nl-BE"), ("fr", "fr-BE")]:
                assert page.locator(f'link[hreflang="{code}"]').get_attribute("href") == canonical_base + paths[key]
            assert page.locator('link[hreflang="x-default"]').get_attribute("href") == canonical_base + paths["en"]
            page.get_by_label(labels["client"], exact=True).fill("Sophie Test")
            page.get_by_label(labels["amount"], exact=True).fill("450")
            page.get_by_label(labels["ref"], exact=True).fill("TEST-88")
            page.get_by_label(labels["days"], exact=True).fill("7")
            page.get_by_label(labels["region"], exact=True).select_option(labels["region_value"])
            for subject in page.get_by_label(labels["subject"], exact=True).all():
                assert "TEST-88" in subject.input_value()
            body = page.get_by_label(labels["body"], exact=True).first
            assert "Sophie Test" in body.input_value() and "450" in body.input_value()
            body.fill("Editable test draft")
            draft = urlparse(page.get_by_role("link", name=labels["mail"], exact=True).first.get_attribute("href"))
            assert draft.scheme == "mailto" and not draft.path
            assert parse_qs(draft.query)["body"] == ["Editable test draft"]
            enquiry = urlparse(page.get_by_role("link", name=labels["cta"], exact=True).get_attribute("href"))
            assert enquiry.scheme == "mailto" and enquiry.path == "hello@webelle.store"
            assert "TEST-88" not in enquiry.query and "Sophie" not in enquiry.query
            if os.environ.get("SCREENSHOT_DIR"):
                page.screenshot(path=os.path.join(os.environ["SCREENSHOT_DIR"], f"payment-{lang}-{width}.png"), full_page=True, animations="disabled")
            assert not errors, errors
            if lang == "en":
                xml = ET.fromstring(page.request.get(base + "/sitemap.xml").text())
                urls = {node.text for node in xml.findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc")}
                assert all(canonical_base + path in urls for path in paths.values())
                assert page.request.get(base + "/tools/not-a-reminder").status == 404
                page.goto(base + "/tools/follow-up-generator?lang=nl", wait_until="networkidle")
                assert page.get_by_role("button", name="Offerte-opvolging").get_attribute("aria-pressed") == "true"
                page.get_by_role("button", name="Betalingsherinnering", exact=True).click()
                assert page.get_by_role("link", name=checks["nl"]["cta"], exact=True).count() == 1
                page.goto(base + "/use-cases/nl/overdue-invoice-peppol-reminders", wait_until="networkidle")
                assert page.locator('a[href="/tools/betalingsherinnering"]').count() >= 1
            print(f"PASS {lang} {width}px: invoice-only tool, canonical, languages, editable draft, enquiry and layout")
        finally:
            browser.close()
