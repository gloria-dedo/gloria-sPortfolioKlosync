// The tab bar: stays on screen while tabs change, and slides away on focused tasks.
import { icon } from "./icons.js";
import { animate, EASE } from "./motion.js";

const TABS = [["home", "house", "Home"], ["cards", "credit-card", "Cards"], null, ["stats", "chart-column", "Stats"], ["settings", "settings", "Settings"]];
/** Centre of each tab, for the marker above it. */
const CENTRES = { home: 44, cards: 117, stats: 273, settings: 346 };

const nav = document.getElementById("nav");
let shown = false;

nav.innerHTML = `<span id="marker"></span>${TABS.map((tab) =>
  tab
    ? `<button data-act="go:${tab[0]}" data-tab="${tab[0]}">${icon(tab[1])}<span>${tab[2]}</span></button>`
    : `<button class="fab" data-act="go:send" aria-label="Send money">${icon("send", 24, 1.9)}</button>`,
).join("")}`;
const marker = nav.querySelector("#marker");
nav.inert = true;

export function updateNav(screen) {
  const visible = screen in CENTRES;
  if (visible) {
    for (const tab of nav.querySelectorAll("[data-tab]")) tab.toggleAttribute("aria-current", tab.dataset.tab === screen);
    if (!shown) marker.style.transition = "none";
    marker.style.transform = `translateX(${CENTRES[screen] - 14}px)`;
    marker.offsetWidth;
    marker.style.transition = "";
  }
  if (visible !== shown) {
    nav.style.transform = visible ? "none" : "translateY(140px)";
    animate(nav, visible ? [{ transform: "translateY(140px)" }, { transform: "none" }] : [{ transform: "none" }, { transform: "translateY(140px)" }], {
      duration: visible ? 620 : 360, delay: visible ? 160 : 0, easing: EASE,
    });
  }
  shown = visible;
  nav.inert = !visible;
}
