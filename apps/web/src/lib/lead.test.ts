import { describe, expect, it } from "vitest";
import { COUNTRIES, searchCountries } from "./countries.ts";
import { checkLead } from "./lead.ts";

const good = { name: "Asha O'Neil", email: "asha@example.com", country: "IN", phone: "9876543210", company: "", website: "", topic: "Sales", message: "I would like to know more." };

describe("lead rules", () => {
  it("accepts good input", () => expect(checkLead(good)).toEqual({}));
  it.each([
    ["name", "A"], ["name", "R2D2"], ["email", "a@b"], ["country", "ZZ"], ["phone", "12345"], ["phone", "98765abcde"],
    ["company", "x"], ["website", "not a url"], ["topic", "Spam"], ["message", "short"], ["message", "          "],
  ])("rejects %s = %s", (field, value) => expect(Object.keys(checkLead({ ...good, [field]: value }))).toEqual([field]));
  it("checks phone length for every country", () => {
    for (const c of COUNTRIES) {
      expect(checkLead({ ...good, country: c.iso, phone: "1".repeat(c.min) })).toEqual({});
      expect(checkLead({ ...good, country: c.iso, phone: "1".repeat(c.max + 1) }).phone).toBeDefined();
      expect(checkLead({ ...good, country: c.iso, phone: "1".repeat(c.min - 1) }).phone).toBeDefined();
    }
  });
  it("rejects a body that is not an object", () => expect(Object.keys(checkLead(null)).length).toBeGreaterThan(5));
  it("searches countries by name or dial code", () => {
    for (const q of ["ind", "+91", "91"]) expect(searchCountries(q).map((c) => c.iso)).toContain("IN");
  });
});
