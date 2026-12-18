import { agencyEmail } from "@/lib/agency"

export async function POST() {
  return Response.json({
    error: "Online subscriptions are paused. Please email WebElle to request updates.",
    contact: agencyEmail,
  }, { status: 410, headers: { "Cache-Control": "no-store" } })
}
