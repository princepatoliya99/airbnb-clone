const { chromium } = require("playwright");
const fs = require("fs");

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  console.log("Navigating to site...");
  await page.goto("https://airbnb-clone-umber-two.vercel.app", {
    waitUntil: "networkidle",
    timeout: 30000,
  });

  // Wait for the button
  console.log("Waiting for button...");
  await page
    .waitForSelector('button:has-text("Show all 50 amenities")', { timeout: 15000 })
    .catch((e) => console.log("Button not found"));

  const svgs = {};

  // click it
  const btn = await page.$('button:has-text("Show all 50 amenities")');
  if (btn) {
    console.log("Clicking button...");
    await btn.click();
    await page.waitForTimeout(2000);
  }

  console.log("Extracting SVGs...");
  const elements = await page.$$(
    ".flex.items-center.gap-4, .flex.items-center.gap-3, .flex.items-center.gap-2, .flex.gap-4, .flex.gap-3",
  );

  for (const el of elements) {
    const text = await el.evaluate((n) => n.textContent?.trim());
    const svg = await el.evaluate((n) => {
      const s = n.querySelector("svg");
      return s ? s.outerHTML : null;
    });
    if (text && svg) {
      svgs[text] = svg;
    }
  }

  fs.writeFileSync("extracted_svgs.json", JSON.stringify(svgs, null, 2));
  console.log("Done! Extracted " + Object.keys(svgs).length + " icons");

  await browser.close();
})();
