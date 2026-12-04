// Every lead form on the site that is sent to Salesforge. Adding a form = adding one entry here,
// then one sendLeadToSalesforge("<id>", values, tracking) call in its server handler.
//
// Not sent (do not add these by mistake):
// - Home page "booking handle" bar (HeroLinkBar): a preview link, it submits nothing and has no phone.
// - Slot picker (SlotPicker): a demo widget with no submit, no name and no phone.

export type ProductRule = { fixed: string } | { field: string; options: string[] } | { fromPage: true };

export interface SalesforgeForm {
  name: string;
  /** Our lead key → their form field name. */
  fields: Partial<Record<"name" | "first_name" | "last_name" | "phone" | "email" | "city" | "state" | "pincode" | "language" | "notes", string>>;
  /** Their field names to pass through as extra keys. */
  extras?: string[];
  product?: ProductRule;
  /** Left out = default listener. */
  route?: string;
}

export const SALESFORGE_FORMS: Record<string, SalesforgeForm> = {
  // Used on /marketing/contact-us, /contact/* and /support/contact-support. The route handler joins
  // the chosen country's dial code and the national number into `phone` before sending.
  contact: {
    name: "Contact form",
    fields: { name: "name", phone: "phone", email: "email", notes: "message" },
    extras: ["company", "website", "topic"],
  },
};

/** Every route used in the list above (each needs SALESFORGE_INBOUND_URL_<ROUTE> etc.). */
export const SALESFORGE_ROUTES = [...new Set(Object.values(SALESFORGE_FORMS).flatMap((f) => (f.route ? [f.route] : [])))];
