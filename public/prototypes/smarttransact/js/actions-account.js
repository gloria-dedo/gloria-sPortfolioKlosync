// Cards, stats and settings.
import { find, refresh } from "./app.js";
import { animate, count, wait } from "./motion.js";
import { closeSheet, toast } from "./overlay.js";
import { amount, categories } from "./screens-main.js";
import { select, sheetFind } from "./select.js";
import { CURRENCIES, cardSpend, months, state } from "./state.js";

let pin = "";

export const accountActions = {
  // Cards
  card(index) {
    const { cards } = state;
    if (Number(index) === cards.front) return accountActions.flip();
    cards.front = Number(index);
    cards.flipped = false;
    find(".deck").querySelectorAll(".slot").forEach((el, i) => {
      el.classList.toggle("front", i === cards.front);
      el.classList.toggle("rear", i !== cards.front);
      el.classList.remove("flipped");
      el.querySelector(".box").dataset.box = i === cards.front ? "ox" : "rear";
    });
    find("#c-freeze em").textContent = cards.frozen[cards.front] ? "Unfreeze" : "Freeze";
  },
  freeze() {
    const { cards } = state;
    const on = (cards.frozen[cards.front] = !cards.frozen[cards.front]);
    find(".slot.front").classList.toggle("frozen", on);
    find("#c-freeze em").textContent = on ? "Unfreeze" : "Freeze";
    toast(on ? "Card frozen" : "Card ready to use");
  },
  flip() { state.cards.flipped = find(".slot.front").classList.toggle("flipped"); },
  async saveCardLimit() {
    state.cards.limit = Number(sheetFind("#cardLimit").value);
    await closeSheet();
    find("#limit-label").textContent = `₵${state.cards.limit.toLocaleString("en-US")} limit`;
    find("#limit-bar").style.width = `${Math.min((cardSpend() / state.cards.limit) * 100, 100)}%`;
  },

  // Stats
  month(index) {
    const all = months();
    const before = all[state.month].total;
    state.month = Number(index);
    select(find(".chart").querySelectorAll("button"), state.month);
    find("#month-name").textContent = `Spent in ${all[state.month].name}`;
    count(find("#month-total"), before, all[state.month].total, (n) => amount("₵", n));
    const old = [...find("#categories").querySelectorAll(".bar span")].map((el) => el.style.width);
    refresh("#categories", categories());
    find("#categories").querySelectorAll(".bar span").forEach((el, i) => animate(el, [{ width: old[i] ?? 0 }, {}], { duration: 620 }));
  },

  // Settings
  faceId() {
    state.settings.face = !state.settings.face;
    find("[role=switch]").setAttribute("aria-checked", state.settings.face);
  },
  async pin(key) {
    if (pin.length === 4) return;
    pin = key === "del" ? pin.slice(0, -1) : pin + key;
    document.querySelectorAll("#pins span").forEach((el, i) => el.classList.toggle("on", i < pin.length));
    if (pin.length < 4) return;
    await wait(260);
    await closeSheet();
    pin = "";
    toast("PIN changed");
  },
  async saveDailyLimit() {
    state.settings.limit = Number(sheetFind("#dailyLimit").value);
    await closeSheet();
    find('[data-act="sheet:dailyLimit"] em').textContent = `₵${state.settings.limit.toLocaleString("en-US")} a day`;
  },
  async mainCurrency(index) {
    state.currency = Number(index);
    await closeSheet();
    find('[data-act="sheet:mainCurrency"] em').textContent = CURRENCIES[state.currency].name;
  },
  async notify(value) {
    state.settings.notify = value;
    await closeSheet();
    find('[data-act="sheet:notify"] em').textContent = value;
  },
  async toast(text) { await closeSheet(); toast(text); },
};
