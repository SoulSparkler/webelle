"""Optional local-only email-draft smoke check (Python Playwright + Chromium).
Start local Next server with OPENROUTER_API_KEY unset. No emails are sent.
"""
import os
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright

origin = os.environ.get("WEBELLE_TEST_ORIGIN", "http://127.0.0.1:3039").rstrip("/")
assert urlparse(origin).hostname in ("127.0.0.1", "localhost"), "Local testing only."
executable = os.environ.get("CHROME_PATH")
launch = {"args": ["--no-sandbox", "--disable-gpu"]}
if executable:
    launch.update(executable_path=executable)
    if os.environ.get("CHROME_SINGLE_PROCESS") == "1":
        launch["args"] += ["--single-process", "--no-zygote"]

with sync_playwright() as pw:
    for width, height in [(390, 844), (1440, 900)]:
        browser = pw.chromium.launch(**launch)
        try:
            page = browser.new_page(viewport={"width": width, "height": height})
            page.route("**/*", lambda route: route.continue_()
                       if route.request.url.startswith(origin + "/") else route.abort())
            errors = []
            requests = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("request", lambda request: requests.append(request.url))
            page.goto(origin + "/", wait_until="networkidle")
            assert page.locator("h1").inner_text().lower() == "stop losing leads to busywork."
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            if width == 390:
                page.get_by_role("button", name="Toggle menu").click()
                page.get_by_role("link", name="Request a quote", exact=True).click()
                assert page.get_by_role("button", name="Toggle menu").get_attribute("aria-expanded") == "false"
            page.get_by_role("link", name="Prepare a quote request for Lead Desk").click()
            assert page.locator("#service").input_value() == "Lead Desk"
            page.get_by_role("button", name="Booking change").click()
            assert page.get_by_text("Keep the original booking", exact=False).count() == 1
            page.locator("#goal").fill("We use Google Sheets to track new leads and miss follow-ups.")
            page.locator("#tools").fill("Gmail, Google Sheets")
            page.get_by_text("Need help shaping your project? Ask Elle (optional)").click()
            page.get_by_role("button", name="Ask Elle", exact=True).click()
            page.get_by_text("AI unavailable").wait_for()
            page.locator("#company").fill("Test Company")
            page.locator("#email").fill("test@example.invalid")
            page.get_by_role("button", name="Prepare email brief").click()
            page.get_by_text("Nothing has been sent yet.", exact=False).wait_for()
            url = urlparse(page.get_by_role("link", name="Open email draft", exact=True).get_attribute("href"))
            assert url.scheme == "mailto" and url.path == "hello@webelle.store"
            query = parse_qs(url.query)
            assert query["subject"] == ["WebElle project request: Lead Desk"]
            assert "Google Sheets" in query["body"][0]
            assert "test@example.invalid" in query["body"][0]
            assert "Test Company" in query["body"][0]
            page.locator("#goal").fill("é" * 1500)
            page.get_by_role("button", name="Prepare email brief").click()
            page.get_by_text("Your brief is long.", exact=False).wait_for()
            assert "é" * 1500 in page.locator("#preview").input_value()
            assert page.get_by_role("link", name="Open short email draft").get_attribute("href").startswith("mailto:hello@webelle.store")
            assert not any("/api/intake" in u or "/api/newsletter/subscribe" in u or "sendfox.com" in u for u in requests)
            page.goto(origin + "/newsletter", wait_until="networkidle")
            assert page.get_by_role("link", name="Request updates by email").get_attribute("href").startswith("mailto:hello@webelle.store")
            page.goto(origin + "/quiz", wait_until="networkidle")
            for answer in ["Organizing & helping", "5–10 hours", "Under $50", "Home — laptop & coffee", "Flexibility"]:
                page.get_by_role("button", name=answer, exact=False).click()
            page.get_by_role("link", name="View my results").click()
            page.wait_for_url("**/results/organizer")
            assert page.get_by_role("link", name="Request updates by email").get_attribute("href").startswith("mailto:hello@webelle.store")
            for path in ["/kits", "/quiz", "/newsletter", "/blog", "/elle", "/sitemap.xml", "/results/organizer"]:
                assert page.request.get(origin + path).status == 200
            for path in ["/api/newsletter/subscribe", "/api/sendfox"]:
                assert page.request.post(origin + path, data={"email": "test@example.invalid"}).status == 410
            assert not errors, errors
            print(f"PASS {width}px: email draft, long brief, no SendFox, guided adviser, legacy routes")
        finally:
            browser.close()
