// Photographs the prototype's screens for the mockups. Serve public/ first, then:
//   node mockups/smarttransact/capture.cjs http://localhost:3000
const { chromium } = require("playwright");
const path = require("node:path");

const base = `${process.argv[2] ?? "http://localhost:3000"}/prototypes/smarttransact/index.html`;
const out = (name) => path.join(__dirname, "screens", `${name}.png`);

const SCREENS = ["onboarding", "signup", "signin", "ready", "home", "activity", "cards", "stats", "settings", "send", "review", "swap", "add", "deposited"];
/** Screens that need a tap first: [file name, screen, control to press]. */
const STATES = [["home-naira", "home", "currency:1"], ["home-dollar", "home", "currency:2"], ["scan", "review", "confirm"], ["sent", "review", "confirm"], ["swapped", "swap", "doSwap"], ["people", "send", "sheet:people"]];

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 900, height: 964 }, deviceScaleFactor: 3 });
  const page = await context.newPage();
  const open = async (screen) => {
    await page.goto("about:blank");
    await page.goto(`${base}#${screen}`);
    await page.waitForSelector(".screen");
    await page.addStyleTag({ content: "body, #device, #app { background: transparent !important; box-shadow: none !important } #hint { display: none } .slot { box-shadow: none !important }" });
    await page.waitForTimeout(1900);
  };
  const shoot = (name, selector = "#app") => page.locator(selector).screenshot({ path: out(name), omitBackground: true });

  for (const name of SCREENS) {
    await open(name);
    if (!["home", "onboarding", "ready", "deposited"].includes(name)) await page.addStyleTag({ content: "#app { background: #fff !important }" });
    await shoot(name);
    if (name === "cards") {
      await page.addStyleTag({ content: ".slot.rear { display: none }" });
      await shoot("card-red", ".slot.front");
    }
  }
  for (const [name, screen, act] of STATES) {
    await open(screen);
    if (!["home", "swapped", "sent"].includes(name) && screen !== "home") await page.addStyleTag({ content: "#app { background: #fff !important }" });
    await page.locator(`#screens [data-act="${act}"]`).click();
    await page.waitForTimeout(name === "scan" ? 700 : 3600);
    await shoot(name);
  }
  await open("cards");
  await page.locator(".slot.rear").click({ position: { x: 150, y: 8 } });
  await page.waitForTimeout(1200);
  await page.addStyleTag({ content: ".slot.rear { display: none }" });
  await shoot("card-ink", ".slot.front");
  await browser.close();
})();
