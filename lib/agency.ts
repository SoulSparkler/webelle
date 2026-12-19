export const specialistOffers = ["Quote Chaser", "Lead Desk", "Inbox Copilot"] as const
export const customServices = ["AI agents", "Workflow automation", "Websites & booking flows", "Custom tools", "Research & data", "Meta Ads & tracking"] as const
export const agencyOffers = [...specialistOffers, ...customServices] as const
export type AgencyOffer = (typeof agencyOffers)[number]

export const agencyEmail = "hello@webelle.store"

export const intakeSources = ["hero", "navigation", "offer", "demo", "service", "direct"] as const
export type IntakeSource = (typeof intakeSources)[number]
