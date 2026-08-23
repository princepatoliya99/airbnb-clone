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
    .box {
      width: 652px;
      font-size: 16px;
      line-height: 24px;
      background: #eee;
    }
  </style>
  </head>
  <body>
    <div class="box" id="test1" style="letter-spacing: -0.01em">
      🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍸, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴
    </div>
    <div class="box" id="test2" style="letter-spacing: -0.015em">
      🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍸, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴
    </div>
    <div class="box" id="test3" style="letter-spacing: -0.025em">
      🌴 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK in the heart of Candolim, featuring a private jacuzzi 🛁 for the perfect unwind. Enjoy high-speed WiFi 💻, Smart TV 📺, pet-friendly comfort 🐾, and stylish interiors. Just minutes from Candolim Beach 🏖️, popular cafés, restaurants, and nightlife 🍸, it's ideal for couples seeking romance, relaxation, and a touch of luxury in North Goa. ❤️🌴
    </div>
  </body>
  </html>
  `;

  await page.setContent(html);

  const h1 = await page.evaluate(() => document.getElementById("test1").clientHeight);
  const h2 = await page.evaluate(() => document.getElementById("test2").clientHeight);
  const h3 = await page.evaluate(() => document.getElementById("test3").clientHeight);

  console.log("Height 1 (-0.01em):", h1);
  console.log("Height 2 (-0.015em):", h2);
  console.log("Height 3 (-0.025em):", h3);

  await browser.close();
})();
