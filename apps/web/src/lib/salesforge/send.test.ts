import { beforeEach, describe, expect, it, vi } from "vitest";
import { Webhook } from "standardwebhooks";
import { handleContact } from "../contact-handler.ts";
import { SALESFORGE_FORMS, type SalesforgeForm } from "./forms.ts";
import { normalizePhone, resetSalesforgeWarnings, sendLeadToSalesforge, type SendOptions } from "./send.ts";
import { getSalesforgeSettings } from "./settings.ts";

const SECRET = "whsec_" + Buffer.from("default-secret-0123456789abcdef").toString("base64");
const ROUTE_SECRET = "whsec_" + Buffer.from("booking-secret-0123456789abcdef").toString("base64");

type Call = { url: string; headers: Record<string, string>; body: string };
function mockFetch(...statuses: (number | "throw")[]) {
  const calls: Call[] = [];
  const fn = vi.fn(async (url: string, init: RequestInit) => {
    calls.push({ url, headers: init.headers as Record<string, string>, body: init.body as string });
    const s = statuses[Math.min(calls.length - 1, statuses.length - 1)];
    if (s === "throw") throw new Error("timeout");
    return new Response(JSON.stringify({ status: "created" }), { status: s });
  });
  return { fn: fn as unknown as typeof fetch, calls };
}
const logger = () => ({ info: vi.fn(), warn: vi.fn(), error: vi.fn() });
const opts = (env: Record<string, string>, f: typeof fetch, log = logger(), routes: string[] = []): SendOptions & { logger: ReturnType<typeof logger> } =>
  ({ fetch: f, logger: log, settings: () => getSalesforgeSettings(env, routes), delaysMs: [1, 1, 1], timeoutMs: 50 });

const FORMS: Record<string, SalesforgeForm> = {
  ...SALESFORGE_FORMS,
  booking: { name: "Booking", fields: { name: "full", phone: "tel" }, extras: ["email", "date", "password"], product: { fixed: "Consultation" }, route: "BOOKING" },
  plan: { name: "Plan", fields: { name: "n", phone: "p" }, product: { field: "plan", options: ["Pro"] } },
};

beforeEach(resetSalesforgeWarnings);

const VALID = { name: "Asha Rao", email: "asha@example.com", country: "IN", phone: "9876543210", company: "Acme", website: "acme.com", topic: "Sales", message: "Please call me after six.", sneaky: "x" };

describe("contact form → Salesforge", () => {
  it("answers the visitor, then sends the standard body once in the background", async () => {
    const { fn, calls } = mockFetch(201);
    const tasks: Promise<unknown>[] = [];
    const request = new Request("http://x/api/contact", { method: "POST", body: JSON.stringify({ ...VALID, tracking: { page: { url: "https://bookacall.gg/marketing/contact-us", title: "Contact" }, utm: { source: "google", bogus: "y" } } }) });
    const res = await handleContact(request, { background: (t) => tasks.push(t()), salesforge: opts({ SALESFORGE_INBOUND_URL: "https://sf.test/in" }, fn) });
    expect(res.status).toBe(200);
    await Promise.all(tasks);
    expect(calls).toHaveLength(1);
    const body = JSON.parse(calls[0].body);
    expect(body).toMatchObject({ name: "Asha Rao", phone: "+919876543210", email: "asha@example.com", notes: "Please call me after six.", company: "Acme", website: "acme.com", topic: "Sales",
      form: { id: "contact", name: "Contact form" }, page: { url: "https://bookacall.gg/marketing/contact-us", title: "Contact" }, utm: { source: "google" } });
    expect(body).not.toHaveProperty("sneaky");
    expect(body).not.toHaveProperty("country");
    expect(body.utm).not.toHaveProperty("bogus");
    expect(body.external_id).toMatch(/^[0-9a-f-]{36}$/);
    expect(calls[0].headers["webhook-id"]).toBe(`lead_${body.external_id}`);
  });

  it("does not send an invalid submission", async () => {
    const { fn, calls } = mockFetch(201);
    const res = await handleContact(new Request("http://x", { method: "POST", body: "{}" }), { background: (t) => void t(), salesforge: opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn) });
    expect(res.status).toBe(400);
    expect(calls).toHaveLength(0);
  });

  it("a Salesforge failure does not break the submit, and the send was attempted", async () => {
    const { fn, calls } = mockFetch("throw");
    const tasks: Promise<unknown>[] = [];
    const res = await handleContact(new Request("http://x", { method: "POST", body: JSON.stringify(VALID) }), { background: (t) => tasks.push(t()), salesforge: { ...opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn), retries: 1 } });
    expect(res.status).toBe(200);
    const [result] = (await Promise.all(tasks)) as { delivered: boolean }[];
    expect(result.delivered).toBe(false);
    expect(calls).toHaveLength(2);
  });
});

describe("sender", () => {
  it("fixed product is sent as is; field product takes the visitor's choice", async () => {
    const { fn, calls } = mockFetch(201);
    const o = { ...opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn), forms: FORMS };
    await sendLeadToSalesforge("booking", { full: "A B", tel: "+15550001111" }, {}, o);
    await sendLeadToSalesforge("plan", { n: "A B", p: "+15550001111", plan: "Pro" }, {}, o);
    expect(JSON.parse(calls[0].body).product).toBe("Consultation");
    expect(JSON.parse(calls[1].body).product).toBe("Pro");
  });

  it("a routed form uses that route's URL and secret", async () => {
    const { fn, calls } = mockFetch(201);
    const env = { SALESFORGE_INBOUND_URL: "https://sf.test/default", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_URL_BOOKING: "https://sf.test/booking", SALESFORGE_INBOUND_SECRET_BOOKING: ROUTE_SECRET };
    const r = await sendLeadToSalesforge("booking", { full: "A B", tel: "+15550001111" }, {}, { ...opts(env, fn, logger(), ["BOOKING"]), forms: FORMS });
    expect(r).toMatchObject({ delivered: true, listener: "BOOKING", fallback: false });
    expect(calls[0].url).toBe("https://sf.test/booking");
    expect(() => new Webhook(ROUTE_SECRET).verify(calls[0].body, calls[0].headers)).not.toThrow();
    expect(() => new Webhook(SECRET).verify(calls[0].body, calls[0].headers)).toThrow();
  });

  it("a route with no URL falls back to default with one warning; no URL at all is NOT delivered", async () => {
    const { fn, calls } = mockFetch(201);
    const o = { ...opts({ SALESFORGE_INBOUND_URL: "https://sf.test/default" }, fn, logger(), ["BOOKING"]), forms: FORMS };
    const r = await sendLeadToSalesforge("booking", { full: "A B", tel: "+15550001111" }, {}, o);
    await sendLeadToSalesforge("booking", { full: "A B", tel: "+15550001111" }, {}, o);
    expect(r).toMatchObject({ delivered: true, listener: "default", fallback: true });
    expect(calls[0].url).toBe("https://sf.test/default");
    expect(o.logger.warn).toHaveBeenCalledTimes(1);

    const none = { ...opts({}, fn), forms: FORMS };
    const r2 = await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, none);
    expect(r2).toMatchObject({ delivered: false, listener: null });
    expect(none.logger.error.mock.calls[0][0]).toMatch(/^Salesforge lead NOT delivered \{.*"formId":"contact"/);
  });

  it("an extra named like a lead key is renamed; secrets are dropped", async () => {
    const { fn, calls } = mockFetch(201);
    await sendLeadToSalesforge("booking", { full: "A B", tel: "+15550001111", email: "x@y.z", date: "Mon", password: "hunter2" }, {}, { ...opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn), forms: FORMS });
    const body = JSON.parse(calls[0].body);
    expect(body.form_email).toBe("x@y.z");
    expect(body).not.toHaveProperty("email");
    expect(body.date).toBe("Mon");
    expect(body).not.toHaveProperty("password");
  });

  it("an unknown form id sends nothing", async () => {
    const { fn, calls } = mockFetch(201);
    const r = await sendLeadToSalesforge("newsletter", { email: "a@b.c" }, {}, opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn));
    expect(r.delivered).toBe(false);
    expect(calls).toHaveLength(0);
  });

  it("signature mode sends verifiable headers; token mode sends Bearer", async () => {
    const a = mockFetch(201);
    await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, opts({ SALESFORGE_INBOUND_URL: "https://sf.test", SALESFORGE_INBOUND_SECRET: SECRET, SALESFORGE_INBOUND_TOKEN: "tok" }, a.fn));
    const h = a.calls[0].headers;
    expect(h["webhook-timestamp"]).toBeTruthy();
    expect(h.authorization).toBeUndefined();
    expect(() => new Webhook(SECRET).verify(a.calls[0].body, h)).not.toThrow();

    const b = mockFetch(201);
    await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, opts({ SALESFORGE_INBOUND_URL: "https://sf.test", SALESFORGE_INBOUND_TOKEN: "tok" }, b.fn));
    expect(b.calls[0].headers.authorization).toBe("Bearer tok");
    expect(b.calls[0].headers["webhook-id"]).toMatch(/^lead_/);
    expect(b.calls[0].headers["webhook-signature"]).toBeUndefined();
  });

  it("retries a 5xx with the same webhook-id; a 401 is not retried and is logged in full", async () => {
    const a = mockFetch(503, 503, 201);
    const r = await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, a.fn));
    expect(r.delivered).toBe(true);
    expect(a.calls).toHaveLength(3);
    expect(new Set(a.calls.map((c) => c.headers["webhook-id"])).size).toBe(1);

    const b = mockFetch(401);
    const o = opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, b.fn);
    const r2 = await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, o);
    expect(r2).toMatchObject({ delivered: false, status: 401 });
    expect(b.calls).toHaveLength(1);
    const line = o.logger.error.mock.calls[0][0] as string;
    const logged = JSON.parse(line.slice(line.indexOf("{")));
    expect(logged).toMatchObject({ formId: "contact", status: 401, webhookId: r2.webhookId });
    expect(logged.body).toEqual(JSON.parse(b.calls[0].body));
  });

  it("409 duplicate and 202 test mode count as delivered", async () => {
    for (const s of [409, 202, 200]) {
      const { fn } = mockFetch(s);
      expect((await sendLeadToSalesforge("contact", { name: "A B", phone: "+15550001111" }, {}, opts({ SALESFORGE_INBOUND_URL: "https://sf.test" }, fn))).delivered).toBe(true);
    }
  });

  it("phone rules", () => {
    expect(normalizePhone("098765 43210", "+91")).toBe("+919876543210");
    expect(normalizePhone("0091 98765 43210", "+91")).toBe("+919876543210");
    expect(normalizePhone("919876543210", "+91")).toBe("+919876543210");
    expect(normalizePhone("(555) 000-1111")).toBe("5550001111");
    expect(normalizePhone("+1 555 000 1111", "+91")).toBe("+15550001111");
  });
});
