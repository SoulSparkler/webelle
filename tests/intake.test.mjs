import test from "node:test"
import assert from "node:assert/strict"
import { intakeSchema, intakeText, projectEmailDraft, newsletterEmailDraft } from "../lib/intake.ts"
import { agencyEmail, agencyOffers } from "../lib/agency.ts"
import { isSameOrigin } from "../lib/request-origin.ts"

const valid = {
  offer: "Quote Chaser",
  goal: "Follow up on the quotes we send every week.",
  tools: "Google Sheets", email: "example@example.invalid", company: "Example", deadline: "", notes: "",
}
test("every offer validates; reply email is optional; invalid or excessive fields fail", () => {
  for (const offer of agencyOffers) assert.equal(intakeSchema.safeParse({ ...valid, offer }).success, true)
  assert.equal(intakeSchema.safeParse({ ...valid, email: "" }).success, true)
  for (const bad of [{ email: "bad" }, { goal: "short" }, { goal: "x".repeat(1501) }, { notes: "x".repeat(2101) }, { offer: "unknown" }, { admin: true }]) {
    assert.equal(intakeSchema.safeParse({ ...valid, ...bad }).success, false)
  }
  const brief = intakeText(intakeSchema.parse(valid))
  assert.match(brief, /Quote Chaser/)
  assert.match(brief, /Google Sheets/)
  assert.match(brief, /example@example.invalid/)
})

test("project and newsletter drafts use a fixed recipient and correctly encode content", () => {
  const input = { ...valid, goal: "Quote follow-up &\r\ncc=attacker@example.invalid? Hello!" }
  const draft = projectEmailDraft(input)
  const url = new URL(draft.href)
  assert.equal(url.protocol, "mailto:")
  assert.equal(url.pathname, agencyEmail)
  assert.equal(url.searchParams.get("subject"), "WebElle project request: Quote Chaser")
  assert.equal(url.searchParams.get("body"), draft.body)
  assert.equal(url.searchParams.get("cc"), null)
  assert.equal(draft.needsCopy, false)
  const newsletter = new URL(newsletterEmailDraft)
  assert.equal(newsletter.pathname, agencyEmail)
  assert.match(newsletter.searchParams.get("subject"), /updates request/)
})

test("long or non-ASCII briefs use a short draft without losing the full copyable text", () => {
  const input = { ...valid, notes: "é".repeat(2000) }
  const draft = projectEmailDraft(input)
  assert.equal(draft.needsCopy, true)
  assert.match(draft.body, /é{2000}/)
  assert.equal(new URL(draft.href).pathname, agencyEmail)
  assert.ok(draft.href.length < 1800)
})

test("origin check accepts exact host under Next's normalized URL and denies foreign origins", () => {
  const mock = (url, origin, host) => new Request(url, { headers: { origin, host } })
  assert.equal(isSameOrigin(mock("http://localhost:3039/api/project", "http://127.0.0.1:3039", "127.0.0.1:3039")), true)
  assert.equal(isSameOrigin(mock("http://localhost/api/project", "https://webelle.store", "webelle.store")), true)
  assert.equal(isSameOrigin(mock("http://localhost/api/project", "https://evil.example.invalid", "webelle.store")), false)
  assert.equal(isSameOrigin(mock("http://localhost/api/project", "http://webelle.store", "webelle.store")), false)
})
