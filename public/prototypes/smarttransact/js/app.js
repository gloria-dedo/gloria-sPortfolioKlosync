// Screen router and the actions behind every control.
import { actions } from "./actions.js";
import { animate, count, enter, transition } from "./motion.js";
import { updateNav } from "./nav.js";
import { closeSheet, openSheet } from "./overlay.js";
import * as main from "./screens-main.js";
import * as moneyScreens from "./screens-money.js";
import * as start from "./screens-start.js";
import { CURRENCIES, state, totalIn } from "./state.js";

const SCREENS = { ...start, ...main, ...moneyScreens };
const LIGHT_STATUS = ["splash", "onboarding", "ready", "home", "sent", "swapped", "deposited"];

const holder = document.getElementById("screens");
const device = document.getElementById("device");
const status = document.getElementById("status");
let current = null;
let busy = false;
let lastTotal = null;

status.innerHTML = `<span>9:41</span><span class="island"></span><svg viewBox="0 0 66 12"><path fill="currentColor" d="M0 8h3v4H0zM5 5.500h3V12H5zM10 3h3v9h-3zM15 0h3v12h-3zM31 2.200c2.300 0 4.400.9 6 2.400l1.100-1.200A10.300 10.300 0 0 0 31 .5c-2.700 0-5.200 1-7.100 2.900L25 4.600a8.600 8.600 0 0 1 6-2.400zm0 4c1.300 0 2.400.5 3.300 1.300l1.100-1.200A6.400 6.400 0 0 0 31 4.500c-1.700 0-3.200.7-4.400 1.800l1.100 1.200c.9-.8 2-1.300 3.300-1.300zm0 5.600 2.100-2.300a3 3 0 0 0-4.200 0z"/><rect x="43.500" y=".5" width="19" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5"/><rect x="45" y="2" width="16" height="8" rx="1.800" fill="currentColor"/><path fill="currentColor" opacity=".6" d="M64 4v4c.9-.3 1.500-1.100 1.500-2S64.900 4.300 64 4z"/></svg>`;

function mount(name) {
  const screen = document.createElement("section");
  screen.className = `screen s-${name}`;
  screen.dataset.screen = name;
  screen.innerHTML = SCREENS[name]();
  holder.append(screen);
  return screen;
}

/** Movements that belong to one screen, played as it arrives. */
function arrive(name, screen) {
  if (name === "home") {
    const total = totalIn(state.currency);
    if (lastTotal !== null && !state.hidden) {
      count(screen.querySelector("#balance"), lastTotal * CURRENCIES[state.currency].rate, total, (n) => main.amount(CURRENCIES[state.currency].symbol, n), 1300);
    }
    lastTotal = totalIn(0);
    for (const t of state.transactions) t.fresh = false;
  }
  if (name === "stats") {
    screen.querySelectorAll(".column").forEach((el, i) =>
      animate(el, [{ height: "18px" }, {}], { duration: 760, delay: 180 + i * 55 }));
  }
}

export async function go(name, { back = false } = {}) {
  if (busy || name === current?.dataset.screen) return;
  busy = true;
  const from = current;
  current = mount(name);
  status.classList.toggle("light", LIGHT_STATUS.includes(name));
  updateNav(name);
  arrive(name, current);
  if (from) await transition(from, current, { back });
  else enter(current);
  busy = false;
}

export const refresh = (selector, html) => { current.querySelector(selector).innerHTML = html; };
export const find = (selector) => current.querySelector(selector);

function run(instruction) {
  const [name, ...args] = instruction.split(":");
  if (name === "go") return go(args[0]);
  if (name === "back") return go(args[0], { back: true });
  if (name === "sheet") return openSheet(...args);
  if (name === "transaction") return openSheet("transaction", args[0]);
  if (name === "close") return closeSheet();
  return actions[name]?.(...args);
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-act]");
  if (target && !target.disabled && !busy) run(target.dataset.act);
});
document.getElementById("scrim").addEventListener("click", closeSheet);
document.addEventListener("submit", (event) => event.preventDefault());
document.addEventListener("input", (event) => actions.input(event.target));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") return closeSheet();
  if (!["send", "swap"].includes(current?.dataset.screen) || !document.getElementById("sheet").hidden) return;
  const key = event.key === "Backspace" ? "del" : event.key;
  if (/^(\d|\.|del)$/.test(key)) actions.key(key);
});

/** Fit the phone to the window: framed on a desktop, edge to edge on a phone. */
function fit() {
  const phone = innerWidth < 560;
  document.body.classList.toggle("on-phone", phone);
  const scale = phone ? Math.min(innerWidth / 390, innerHeight / 844) : Math.min((innerHeight - 96) / 868, 1);
  device.style.setProperty("--scale", Math.max(scale, 0.4));
}
addEventListener("resize", fit);
fit();

const first = location.hash.slice(1);
const known = Object.hasOwn(SCREENS, first) && first !== "splash";
await document.fonts.ready;
await go(known ? first : "splash");
if (!known) setTimeout(() => current.dataset.screen === "splash" && go("onboarding"), 1700);
