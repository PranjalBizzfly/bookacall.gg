// Run against a started server: node smoke.mjs [baseUrl]
import { ROUTES } from "./src/content/inventory.ts";

const base = process.argv[2] ?? "http://localhost:3217";
const get = async (p) => { const r = await fetch(base + p); return { status: r.status, body: await r.text() }; };

for (let i = 0; i < 60; i++) { try { await get("/robots.txt"); break; } catch { await new Promise((r) => setTimeout(r, 500)); } }

const failures = [];
const links = new Set();
const titles = new Map();
for (const { path } of ROUTES) {
  const { status, body } = await get(path);
  if (status !== 200) failures.push(`${path}: status ${status}`);
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) failures.push(`${path}: needs exactly one h1`);
  if (!body.includes('rel="canonical"')) failures.push(`${path}: no canonical`);
  if (!body.includes('name="description"')) failures.push(`${path}: no description`);
  const title = body.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title || titles.has(title)) failures.push(`${path}: missing or duplicate title ${title} (${titles.get(title)})`);
  titles.set(title, path);
  for (const m of body.matchAll(/<a [^>]*href="(\/[^"#?]*)"/g)) links.add(m[1]);
}
for (const l of links) if ((await get(l)).status !== 200) failures.push(`broken link ${l}`);
if ((await get("/no-such-page")).status !== 404) failures.push("unknown path should be 404");
const sitemap = (await get("/sitemap.xml")).body.match(/<loc>/g)?.length;

console.log(`${ROUTES.length} routes, ${links.size} internal links, ${sitemap} sitemap entries, ${failures.length} failures`);
failures.slice(0, 40).forEach((f) => console.log(f));
process.exit(failures.length ? 1 : 0);
