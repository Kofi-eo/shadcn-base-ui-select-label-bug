// Captures a screenshot demonstrating the Base UI Select label-vs-value bug.
// Usage: pnpm dev (in another shell), then `node scripts/capture-bug.mjs <port>`
import puppeteer from "puppeteer";

const port = process.argv[2] ?? "3000";
const url = `http://localhost:${port}`;

const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setViewport({ width: 900, height: 700, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle0" });

await page.click('[data-testid="trigger"]');
await page.waitForSelector('[role="option"]');
const option = await page.evaluateHandle(() =>
  Array.from(document.querySelectorAll('[role="option"]')).find(
    (el) => el.textContent?.trim() === "Apple",
  ),
);
await option.click();
await new Promise((r) => setTimeout(r, 250));

await page.screenshot({
  path: "docs/bug.png",
  clip: { x: 80, y: 20, width: 720, height: 520 },
});
await browser.close();
console.log("Wrote docs/bug.png");
