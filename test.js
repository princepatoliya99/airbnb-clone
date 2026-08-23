const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("file://" + __dirname + "/test.html");
  await page.screenshot({ path: "test_icons.png" });
  await browser.close();
})();
