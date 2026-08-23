const puppeteer = require("puppeteer");
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
    body {
      font-family: 'Inter', sans-serif;
      margin: 50px;
    }
    .text-block {
      font-size: 15px;
      white-space: nowrap;
      display: inline-block;
    }
    .bold { font-weight: 600; }
  </style>
  </head>
  <body>
    <div class="text-block" id="test1">
      <span class="bold">₹28,499</span> <span>for 5 nights</span>
    </div>
    <div class="text-block" id="test2" style="letter-spacing: -0.01em">
      <span class="bold">₹28,499</span> <span>for 5 nights</span>
    </div>
    <div class="text-block" id="test3" style="letter-spacing: -0.025em">
      <span class="bold">₹28,499</span> <span>for 5 nights</span>
    </div>
  </body>
  </html>
  `;

  await page.setContent(html);

  const w1 = await page.evaluate(() => document.getElementById("test1").offsetWidth);
  const w2 = await page.evaluate(() => document.getElementById("test2").offsetWidth);
  const w3 = await page.evaluate(() => document.getElementById("test3").offsetWidth);

  console.log("Width 1 (normal):", w1);
  console.log("Width 2 (-0.01em):", w2);
  console.log("Width 3 (-0.025em):", w3);

  await browser.close();
})();
