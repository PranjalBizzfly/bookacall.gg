import { describe, expect, it } from "vitest";
import { PAGES, ROUTES } from "./index.ts";
import { checkPages } from "./rules.ts";

describe("route inventory", () => {
  it("has exactly 417 routes, numbered 1 to 417, with unique paths", () => {
    expect(ROUTES.map((r) => r.n)).toEqual(Array.from({ length: 417 }, (_, i) => i + 1));
    expect(new Set(ROUTES.map((r) => r.path)).size).toBe(417);
  });
});

describe("page content", () => {
  it("covers every route except the home page component", () => {
    expect(ROUTES.filter((r) => r.path !== "/" && !(r.path in PAGES)).map((r) => r.path)).toEqual([]);
  });
  it("meets the depth, uniqueness and linking rules", () => {
    expect(checkPages(PAGES)).toEqual([]);
  });
});
