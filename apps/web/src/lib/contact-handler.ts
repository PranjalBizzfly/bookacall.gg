import { findCountry } from "./countries.ts";
import { checkLead, FIELDS } from "./lead.ts";
import { sendLeadToSalesforge, type SendContext, type SendOptions } from "./salesforge/send.ts";

export interface ContactDeps {
  /** Runs work after the response is sent (Next's `after` in production). */
  background: (task: () => Promise<unknown>) => void;
  salesforge?: SendOptions;
}

const str = (v: unknown) => (typeof v === "string" ? v : undefined);

/** POST /api/contact: validate, answer the visitor, then send the lead to Salesforge in the background. */
export async function handleContact(request: Request, deps: ContactDeps): Promise<Response> {
  const input = await request.json().catch(() => null);
  const errors = checkLead(input);
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 400 });

  const source = input as Record<string, unknown>;
  const values: Record<string, string> = Object.fromEntries(FIELDS.map((f) => [f, (source[f] as string).trim()]));
  values.phone = `${findCountry(values.country)!.dial}${values.phone}`;

  const t = (source.tracking ?? {}) as Record<string, Record<string, unknown> | undefined>;
  const context: SendContext = {
    page: { url: str(t.page?.url), title: str(t.page?.title) },
    utm: Object.fromEntries(Object.entries(t.utm ?? {}).flatMap(([k, v]) => (typeof v === "string" ? [[k, v]] : []))),
  };

  deps.background(() => sendLeadToSalesforge("contact", values, context, deps.salesforge));
  return Response.json({ ok: true });
}
