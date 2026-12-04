// Sends test leads through the real sender and forms list, with no retries.
//   pnpm salesforge:test --form contact
//   pnpm salesforge:test --all
//   pnpm salesforge:test --resend <file>   (one "NOT delivered" log line, or just its JSON object)
// Exit code 0 when every lead was delivered, else 1.
import { readFileSync } from "node:fs";
import { SALESFORGE_FORMS } from "../src/lib/salesforge/forms.ts";
import { deliverPayload, sendLeadToSalesforge, type SendResult } from "../src/lib/salesforge/send.ts";
import { getSalesforgeSettings } from "../src/lib/salesforge/settings.ts";

const SAMPLE_EXTRAS: Record<string, string> = { company: "Example Ltd", website: "example.com", topic: "Sales" };

function sample(formId: string): Record<string, string> {
  const form = SALESFORGE_FORMS[formId];
  const code = getSalesforgeSettings().defaultCountryCode ?? "";
  const digits = String(Math.floor(6_000_000_000 + Math.random() * 3_999_999_999));
  const values: Record<string, string> = {};
  const f = form.fields;
  if (f.name) values[f.name] = `Test Lead (${formId})`;
  if (f.first_name) values[f.first_name] = "Test";
  if (f.last_name) values[f.last_name] = `Lead (${formId})`;
  if (f.phone) values[f.phone] = `${code}${digits}`;
  if (f.email) values[f.email] = "test.lead@example.com";
  if (f.notes) values[f.notes] = "Test from BookACall.gg";
  if (form.product && "field" in form.product) values[form.product.field] = form.product.options[0];
  for (const extra of form.extras ?? []) values[extra] = SAMPLE_EXTRAS[extra] ?? "Sample";
  return values;
}

const print = (r: SendResult) => console.log(`${r.formId} · ${r.listener ?? "none"} · ${r.status ?? "-"} · ${typeof r.body === "string" ? r.body : JSON.stringify(r.body)}`);
const opts = { retries: 0 };
const [flag, arg] = process.argv.slice(2);
let results: SendResult[] = [];

if (flag === "--form" && arg && SALESFORGE_FORMS[arg]) {
  results = [await sendLeadToSalesforge(arg, sample(arg), { page: { url: "https://bookacall.gg/test", title: "Salesforge test lead" } }, opts)];
} else if (flag === "--all") {
  for (const id of Object.keys(SALESFORGE_FORMS)) results.push(await sendLeadToSalesforge(id, sample(id), {}, opts));
} else if (flag === "--resend" && arg) {
  const text = readFileSync(arg, "utf8").trim();
  const json = JSON.parse(text.slice(text.indexOf("{")));
  results = [await deliverPayload(json.body ?? json, opts)];
} else {
  console.error(`Usage: --form <${Object.keys(SALESFORGE_FORMS).join("|")}> | --all | --resend <file>`);
  process.exit(1);
}
results.forEach(print);
process.exit(results.every((r) => r.delivered) ? 0 : 1);
