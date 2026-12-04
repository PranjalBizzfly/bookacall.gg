import { ROUTES } from "./inventory.ts";
import type { PageContent, Section } from "./types.ts";

export const MIN_WORDS = 550;
const known = new Set(ROUTES.map((r) => r.path));

function sectionText(s: Section): string[] {
  const head = [s.heading, ...("intro" in s && s.intro ? [s.intro] : [])];
  if (s.kind === "prose") return [...head, ...s.paragraphs];
  if (s.kind === "list") return [...head, ...s.items];
  if (s.kind === "table") return [...head, ...s.columns, ...s.rows.flat()];
  return [...head, ...s.items.flat()];
}

export const pageText = (p: PageContent) => [p.heading, p.lead, ...p.sections.flatMap(sectionText), ...(p.faqs ?? []).flat()];
export const wordCount = (p: PageContent) => pageText(p).join(" ").split(/\s+/).filter(Boolean).length;

/** Returns every rule broken by a set of pages. */
export function checkPages(pages: Record<string, PageContent>): string[] {
  const out: string[] = [];
  const seen = new Map<string, string>();
  const once = (value: string, path: string) => {
    const other = seen.get(value);
    if (other) out.push(`${path}: repeats text from ${other}: "${value.slice(0, 70)}"`);
    else seen.set(value, path);
  };
  for (const [path, p] of Object.entries(pages)) {
    if (!known.has(path) || path === "/") out.push(`${path}: not an inventory route`);
    if (p.sections.length < 5) out.push(`${path}: needs at least 5 sections`);
    if ((p.faqs?.length ?? 0) < 4) out.push(`${path}: needs at least 4 faqs`);
    const words = wordCount(p);
    if (words < MIN_WORDS) out.push(`${path}: ${words} words, needs ${MIN_WORDS}`);
    if (p.title.length > 60) out.push(`${path}: title over 60 characters`);
    if (p.description.length < 60 || p.description.length > 165) out.push(`${path}: description is ${p.description.length} characters, needs 60-165`);
    if (p.related.length !== 3 || p.related.includes(path)) out.push(`${path}: needs exactly 3 related links, none to itself`);
    for (const link of p.related) if (!known.has(link)) out.push(`${path}: unknown link ${link}`);
    if (new Set(p.sections.map((s) => s.heading)).size !== p.sections.length) out.push(`${path}: duplicate section heading`);
    for (const key of ["title", "description", "heading", "lead"] as const) once(p[key], path);
    // Long sentences must be written for one page only.
    for (const text of [...p.sections.flatMap(sectionText), ...(p.faqs ?? []).map((f) => f[1])]) if (text.length > 60) once(text, path);
  }
  return out;
}
