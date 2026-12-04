import { checkLead } from "@/lib/lead";

export async function POST(request: Request) {
  const errors = checkLead(await request.json().catch(() => null));
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });
  // No mail service or database is connected, so nothing is stored or sent. The form says so.
  return Response.json({ ok: true, delivered: false });
}
