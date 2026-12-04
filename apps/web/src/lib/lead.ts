import { findCountry } from "./countries.ts";

export const TOPICS = ["Sales", "Support", "Partnership", "Media", "Other"];
export const FIELDS = ["name", "email", "country", "phone", "company", "website", "topic", "message"] as const;
export type Field = (typeof FIELDS)[number];
export type Lead = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;

const RULES: Record<Field, (value: string, lead: Lead) => string | undefined> = {
  name: (v) => !v ? "Enter your name." : !/^[\p{L}\p{M} '’.]{2,60}$/u.test(v) ? "Use 2 to 60 letters. Spaces, apostrophes and full stops are fine." : undefined,
  email: (v) => !v ? "Enter your email address." : v.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(v) ? "Enter an email address like name@example.com." : undefined,
  country: (v) => findCountry(v) ? undefined : "Choose a country.",
  phone: (v, lead) => {
    const c = findCountry(lead.country);
    const min = c?.min ?? 6, max = c?.max ?? 15;
    if (!v) return "Enter your phone number.";
    if (!/^[0-9]+$/.test(v)) return "Use digits only.";
    return v.length < min || v.length > max ? `Enter ${min === max ? min : `${min} to ${max}`} digits.` : undefined;
  },
  company: (v) => v && (v.length < 2 || v.length > 80) ? "Use 2 to 80 characters." : undefined,
  website: (v) => v && (v.length > 200 || !/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}(\/\S*)?$/i.test(v)) ? "Enter a web address like example.com." : undefined,
  topic: (v) => TOPICS.includes(v) ? undefined : "Choose a topic.",
  message: (v) => !v ? "Enter your message." : v.length < 10 || v.length > 1000 ? "Use 10 to 1000 characters." : undefined,
};

/** The same rules run in the browser and on the server. Values are trimmed first. */
export const checkField = (field: Field, lead: Lead) => RULES[field](lead[field].trim(), lead);

export function checkLead(input: unknown): Errors {
  const source = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const lead = Object.fromEntries(FIELDS.map((f) => [f, typeof source[f] === "string" ? source[f] : ""])) as Lead;
  return Object.fromEntries(FIELDS.flatMap((f) => { const e = checkField(f, lead); return e ? [[f, e]] : []; }));
}
