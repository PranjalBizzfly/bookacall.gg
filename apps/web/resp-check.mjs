// Responsive check against a started server: node resp-check.mjs [baseUrl]
// Set PLAYWRIGHT_BROWSERS_PATH to the project's .pw folder first.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { ROUTES } from "./src/content/inventory.ts";

const base = process.argv[2] ?? "http://localhost:3292";
mkdirSync(".next/resp", { recursive: true });
const browser = await chromium.launch();
const problems = [];

async function check(path, width, shot) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, isMobile: width < 768, hasTouch: width < 1024 });
  await page.goto(base + path, { waitUntil: "load" });
  const found = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth, out = [];
    if (document.documentElement.scrollWidth > vw + 1) out.push(`page scrolls sideways (${document.documentElement.scrollWidth}px wide)`);
    for (const el of document.querySelectorAll("main *, header *, footer *")) {
      const b = el.getBoundingClientRect();
      if (!b.width || getComputedStyle(el).position === "fixed") continue;
      if (el.closest(".mega, dialog, .sr-only, [aria-hidden=true], .overflow-x-auto, .overflow-hidden")) continue;
      if (b.right > vw + 1) out.push(`sticks out: <${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 50)}"> right edge ${Math.round(b.right)}px`);
      if (vw < 768 && /^(A|BUTTON)$/.test(el.tagName) && b.height < 24 && !el.closest("footer, p, li, nav[aria-label=Breadcrumb]"))
        out.push(`small tap target "${el.textContent.trim().slice(0, 30)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
    }
    return [...new Set(out)].slice(0, 6);
  });
  found.forEach((f) => problems.push(`${width}px ${path}: ${f}`));
  if (shot) await page.screenshot({ path: `.next/resp/${width}${path.replaceAll("/", "_") || "_home"}.png` });
  await page.close();
}

const sample = ["/", "/marketing/about-bookacall", "/marketing/contact-us", "/marketing/interactive-product-demo", "/pricing/free-plan", "/site-map", "/features/availability-management"];
for (const w of [320, 375, 414, 768, 1024, 1280, 1920]) for (const p of sample) await check(p, w, true);
for (const w of [360, 820]) for (const { path } of ROUTES) await check(path, w, false);
console.log(`${problems.length} problems`);
problems.slice(0, 80).forEach((p) => console.log(p));
await browser.close();
