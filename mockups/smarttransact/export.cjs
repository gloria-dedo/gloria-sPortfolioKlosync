// Exports every board in mockups.html to output/ at twice its size: node mockups/smarttransact/export.cjs
const { chromium } = require("playwright");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  await page.goto(`file://${path.join(__dirname, "mockups.html")}`);
  await page.evaluate(() => document.fonts.ready);
  for (const board of await page.locator(".board").all()) {
    await board.screenshot({ path: path.join(__dirname, "output", `${await board.getAttribute("id")}.png`) });
  }
  await browser.close();
})();
