// Usage (from apps/web): node check-content.ts features-a [more names]
import { checkPages } from "./src/content/rules.ts";
import type { PageContent } from "./src/content/types.ts";

let pages: Record<string, PageContent> = {};
for (const name of process.argv.slice(2)) {
  const mod = await import(`./src/content/${name}.ts`);
  pages = { ...pages, ...(mod.default as Record<string, PageContent>) };
}
const problems = checkPages(pages);
problems.forEach((p) => console.log(p));
console.log(`${Object.keys(pages).length} pages, ${problems.length} problems`);
process.exit(problems.length ? 1 : 0);
