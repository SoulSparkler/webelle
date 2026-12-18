import { z } from "zod"
import { agencyEmail, agencyOffers } from "./agency.ts"

export const intakeSchema = z.object({
  offer: z.enum(agencyOffers),
  goal: z.string().trim().min(10).max(1500),
  tools: z.string().trim().max(250).default(""),
  deadline: z.string().trim().max(100).default(""),
  notes: z.string().trim().max(2100).default(""),
  email: z.string().trim().max(254).refine(value => !value || z.string().email().safeParse(value).success),
  company: z.string().trim().max(120).default(""),
}).strict()

export type IntakePayload = z.infer<typeof intakeSchema>

export function intakeText(input: IntakePayload) {
  return [
    "Project: " + input.offer,
    "Goal: " + input.goal.trim(),
    input.tools.trim() && "Current tools: " + input.tools.trim(),
    input.deadline.trim() && "Target date: " + input.deadline.trim(),
    input.notes.trim() && "Additional context: " + input.notes.trim(),
    input.company.trim() && "Business: " + input.company.trim(),
    input.email.trim() && "Preferred reply email: " + input.email.trim(),
  ].filter(Boolean).join("\r\n\r\n")
}

function emailLink(subject: string, body: string) {
  return "mailto:" + agencyEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body)
}

// Some email clients limit mailto URL length. Never silently omit the full brief.
export function projectEmailDraft(input: IntakePayload) {
  const subject = "WebElle project request: " + input.offer
  const body = intakeText(input)
  const full = emailLink(subject, body)
  const needsCopy = full.length > 1800
  return {
    body,
    needsCopy,
    href: needsCopy ? emailLink(subject, "Hello WebElle, I would like to discuss " + input.offer + ". My project brief:\r\n\r\n") : full,
  }
}

export const newsletterEmailDraft = emailLink(
  "The Starter — updates request",
  "Hello WebElle, I would like to hear when The Starter newsletter becomes available again. Thank you!",
)
