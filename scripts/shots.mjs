// Screenshots pages at 1440 and 390 wide into shots/. Dev server must be running.
// Usage: npm run shots              (homepage only)
//        npm run shots -- / /commercial-tree-surgery/site-clearance
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.env.SHOTS_BASE ?? "http://localhost:3000";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/"];
const widths = [1440, 390];

await mkdir("shots", { recursive: true });
// Cloud sessions provide Chrome at $CHROME_PATH; locally Playwright uses its own browser.
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

for (const path of paths) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: 1 });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    // Walk down the page so lazy-loaded images load, then back to the top.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += 400) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(900);
    const slug = path === "/" ? "home" : path.replace(/^\//, "").replace(/[^a-z0-9]+/gi, "-").replace(/-$/, "");
    const file = `shots/${slug}-${width}.png`;
    await page.screenshot({ path: file, fullPage: true });
    // Flag anything wider than the viewport.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    console.log(`${file}${overflow > 0 ? `  OVERFLOW ${overflow}px` : ""}`);
    await page.close();
  }
}

await browser.close();
