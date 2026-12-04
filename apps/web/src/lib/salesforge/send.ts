import { Webhook } from "standardwebhooks";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./forms.ts";
import { getSalesforgeSettings, type Listener, type SalesforgeSettings } from "./settings.ts";

// Sends one lead to a Salesforge inbound webhook in the standard format. Never throws.
//
// Limits to know about:
// - Retries are held in memory. A restart or deploy during the retry window loses them; the lead
//   is then neither delivered nor logged. This site has no job queue to make that durable.
// - The full retry window is ~36 s plus up to 10 s per try. On serverless hosting that can exceed
//   the function's time limit; lower `retries` / `delaysMs` there, or add a queue.
// - A lead that ends NOT delivered is logged in full on one line, because the site has no database
//   to keep it in. That line holds the visitor's personal data: keep log access restricted.

export interface SendContext {
  page?: { url?: string; title?: string };
  utm?: Partial<Record<"source" | "medium" | "campaign" | "term" | "content", string>>;
}

export interface Logger { info(...a: unknown[]): void; warn(...a: unknown[]): void; error(...a: unknown[]): void }

export interface SendOptions {
  retries?: number;
  timeoutMs?: number;
  delaysMs?: number[];
  fetch?: typeof fetch;
  /** A settings reader, or fixed settings. Defaults to the env-var reader. */
  settings?: SalesforgeSettings | (() => SalesforgeSettings);
  env?: Record<string, string | undefined>;
  logger?: Logger;
  forms?: Record<string, SalesforgeForm>;
}

export interface SendResult {
  delivered: boolean;
  status: number | null;
  body: unknown;
  webhookId: string | null;
  formId: string;
  listener: string | null;
  fallback: boolean;
}

type Payload = Record<string, unknown> & { external_id: string; form: { id: string; name: string } };

const LEAD_KEYS = ["name", "first_name", "last_name", "phone", "email", "city", "state", "pincode", "language", "notes", "product", "external_id"];
const RESERVED = new Set([...LEAD_KEYS, "form", "page", "utm"]);
const SECRET_FIELD = /(pass(word|wd)?|card|cvv|cvc|otp|token|secret|ssn|file|upload)/i;
const warned = new Set<string>();

const cut = (v: unknown, max = 200) => {
  if (v === undefined || v === null) return undefined;
  const s = String(v).trim();
  return s ? s.slice(0, max) : undefined;
};

export function normalizePhone(raw: string, countryCode?: string): string {
  const p = raw.replace(/[\s\-.()]/g, "");
  if (p.startsWith("+")) return p;
  if (p.startsWith("00")) return `+${p.slice(2)}`;
  if (!countryCode) return p;
  const code = countryCode.replace(/\D/g, "");
  const rest = p.startsWith("0") ? p.slice(1) : p;
  if (rest.startsWith(code) && rest.length - code.length >= 8) return `+${rest}`;
  return `+${code}${rest}`;
}

export function buildPayload(formId: string, form: SalesforgeForm, submitted: Record<string, unknown>, context: SendContext = {}, countryCode?: string): Payload {
  const body: Record<string, unknown> = {};
  for (const [key, field] of Object.entries(form.fields)) {
    const value = cut(submitted[field!], key === "notes" ? 4000 : 200);
    if (value !== undefined) body[key] = key === "phone" ? normalizePhone(value, countryCode) : value;
  }
  const product = form.product;
  if (product) {
    const value = "fixed" in product ? product.fixed : "field" in product ? submitted[product.field] : context.page?.title;
    const p = cut(value);
    if (p) body.product = p;
  }
  for (const extra of form.extras ?? []) {
    if (SECRET_FIELD.test(extra)) continue;
    const value = cut(submitted[extra]);
    if (value !== undefined) body[RESERVED.has(extra) ? `form_${extra}` : extra] = value;
  }
  body.external_id = crypto.randomUUID();
  body.form = { id: formId, name: form.name };
  const page = { url: cut(context.page?.url, 2000), title: cut(context.page?.title, 200) };
  if (page.url || page.title) body.page = Object.fromEntries(Object.entries(page).filter(([, v]) => v));
  const utm = Object.fromEntries(Object.entries(context.utm ?? {}).flatMap(([k, v]) => {
    const c = ["source", "medium", "campaign", "term", "content"].includes(k) ? cut(v) : undefined;
    return c ? [[k, c]] : [];
  }));
  if (Object.keys(utm).length) body.utm = utm;
  return body as Payload;
}

function readSettings(options: SendOptions): SalesforgeSettings {
  const s = options.settings;
  if (typeof s === "function") return s();
  if (s) return s;
  return getSalesforgeSettings(options.env ?? process.env);
}

function pickListener(form: SalesforgeForm | undefined, settings: SalesforgeSettings, logger: Logger) {
  const route = form?.route;
  if (route && settings.listeners[route]?.url) return { name: route, listener: settings.listeners[route], fallback: false };
  if (settings.listeners.default?.url) {
    if (route && !warned.has(`route:${route}`)) {
      warned.add(`route:${route}`);
      logger.warn(`Salesforge: SALESFORGE_INBOUND_URL_${route} is not set; route ${route} falls back to the default listener.`);
    }
    return { name: "default", listener: settings.listeners.default, fallback: Boolean(route) };
  }
  if (!warned.has("none")) {
    warned.add("none");
    logger.warn("Salesforge: SALESFORGE_INBOUND_URL is not set; leads are not delivered (they are logged as NOT delivered).");
  }
  return null;
}

function headersFor(listener: Listener, webhookId: string, body: string): Record<string, string> {
  const headers: Record<string, string> = { "content-type": "application/json", "webhook-id": webhookId };
  if (listener.secret) {
    const ts = new Date();
    headers["webhook-timestamp"] = String(Math.floor(ts.getTime() / 1000));
    headers["webhook-signature"] = new Webhook(listener.secret).sign(webhookId, ts, body);
  } else if (listener.token) {
    headers.authorization = `Bearer ${listener.token}`;
  }
  return headers;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const isRetry = (status: number) => status === 408 || status === 429 || status >= 500;

/** Sends an already built body (used by sendLeadToSalesforge and by --resend). */
export async function deliverPayload(payload: Payload, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? console;
  const forms = options.forms ?? SALESFORGE_FORMS;
  const formId = payload.form?.id;
  const result: SendResult = { delivered: false, status: null, body: null, webhookId: `lead_${payload.external_id}`, formId, listener: null, fallback: false };
  try {
    const picked = pickListener(forms[formId], readSettings(options), logger);
    if (picked) {
      result.listener = picked.name;
      result.fallback = picked.fallback;
      const doFetch = options.fetch ?? fetch;
      const retries = options.retries ?? 3;
      const delays = options.delaysMs ?? [1000, 5000, 30000];
      const text = JSON.stringify(payload);
      for (let attempt = 0; attempt <= retries; attempt++) {
        if (attempt > 0) await sleep(delays[Math.min(attempt - 1, delays.length - 1)] ?? 0);
        let retry: boolean;
        try {
          const res = await doFetch(picked.listener.url!, {
            method: "POST",
            headers: headersFor(picked.listener, result.webhookId!, text), // fresh timestamp per try
            body: text,
            signal: AbortSignal.timeout(options.timeoutMs ?? 10_000),
          });
          result.status = res.status;
          const raw = await res.text();
          try { result.body = JSON.parse(raw); } catch { result.body = raw; }
          if ((res.status >= 200 && res.status < 300) || res.status === 409) {
            result.delivered = true;
            const status = (result.body as { status?: string } | null)?.status;
            if (res.status === 202 && status === "test") logger.info(`Salesforge: ${formId} lead received in test mode.`);
            if (res.status === 202 && status === "needs_review") logger.warn(`Salesforge: ${formId} lead needs review (name or phone missing).`);
            return result;
          }
          retry = isRetry(res.status);
        } catch (error) {
          result.status = null;
          result.body = String(error);
          retry = true; // network error or timeout
        }
        if (!retry) break;
      }
    }
  } catch (error) {
    result.body = String(error);
  }
  // Contains personal data: see the note at the top of this file.
  logger.error(`Salesforge lead NOT delivered ${JSON.stringify({ formId, listener: result.listener, status: result.status, webhookId: result.webhookId, body: payload })}`);
  return result;
}

export async function sendLeadToSalesforge(formId: string, submitted: Record<string, unknown>, context: SendContext = {}, options: SendOptions = {}): Promise<SendResult> {
  const logger = options.logger ?? console;
  const form = (options.forms ?? SALESFORGE_FORMS)[formId];
  if (!form) {
    logger.error(`Salesforge: unknown form id "${formId}"; nothing sent.`);
    return { delivered: false, status: null, body: null, webhookId: null, formId, listener: null, fallback: false };
  }
  let payload: Payload;
  try {
    payload = buildPayload(formId, form, submitted, context, readSettings(options).defaultCountryCode);
  } catch (error) {
    logger.error(`Salesforge: could not build the ${formId} lead: ${String(error)}`);
    return { delivered: false, status: null, body: null, webhookId: null, formId, listener: null, fallback: false };
  }
  if (!payload.phone) logger.warn(`Salesforge: ${formId} lead has no phone; it will land in "needs review".`);
  return deliverPayload(payload, options);
}

/** Test helper: forget the once-per-process warnings. */
export const resetSalesforgeWarnings = () => warned.clear();
