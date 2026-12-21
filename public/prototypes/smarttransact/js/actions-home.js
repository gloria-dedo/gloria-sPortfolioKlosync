// Home and transactions.
import { find, refresh } from "./app.js";
import { icon } from "./icons.js";
import { animate, count } from "./motion.js";
import { closeSheet, toast } from "./overlay.js";
import { row } from "./parts.js";
import { activityList, amount, balance } from "./screens-main.js";
import { BILLS } from "./sheets.js";
import { CURRENCIES, record, state, totalIn } from "./state.js";
import { select, sheetFind } from "./select.js";

export const homeActions = {
  // Home
  currency(index) {
    const before = totalIn(state.currency);
    state.currency = Number(index);
    select(find(".segments").querySelectorAll("button"), state.currency);
    find(".segments").style.setProperty("--at", state.currency);
    if (state.hidden) return;
    count(find("#balance"), before, totalIn(state.currency), (n) => amount(CURRENCIES[state.currency].symbol, n));
  },
  hide() {
    state.hidden = !state.hidden;
    find("#eye").innerHTML = icon(state.hidden ? "eye-off" : "eye", 18);
    find("#eye").setAttribute("aria-label", `${state.hidden ? "Show" : "Hide"} balance`);
    find("#balance").innerHTML = balance();
    animate(find("#balance"), [{ filter: "blur(10px)", opacity: 0.2 }, { filter: "blur(0)", opacity: 1 }]);
  },
  pick(value) {
    state.picked = Number(value);
    const all = [...document.querySelectorAll("#sheet .amounts button")];
    select(all, all.findIndex((el) => el.dataset.act === `pick:${value}`));
    const main = sheetFind(".btn.red");
    main.textContent = `${main.textContent.split(" ")[0]} ₵${state.picked.toLocaleString("en-US")}`;
  },
  async payBill(id) {
    const [name, glyph, , list] = BILLS[id];
    const value = state.picked ?? list[1];
    state.picked = null;
    if (value > state.wallets.c) return toast("That is more than your balance");
    const before = totalIn(state.currency);
    record({ icon: glyph, name, amount: -value, kind: "bill" });
    await closeSheet();
    toast(`₵${value} paid for ${name.toLowerCase()}`);
    if (!state.hidden) count(find("#balance"), before, totalIn(state.currency), (n) => amount(CURRENCIES[state.currency].symbol, n));
    homeActions.newRow();
  },
  newRow() {
    const first = find(".home-sheet .row");
    first.insertAdjacentHTML("beforebegin", row(state.transactions[0]));
    animate(first.previousElementSibling, [{ height: 0, minHeight: 0, opacity: 0 }, { height: "64px", minHeight: "64px", opacity: 1 }], { duration: 560 });
  },

  // Transactions
  search() {
    const input = find("#search");
    input.hidden = !input.hidden;
    if (!input.hidden) { animate(input, [{ height: 0, opacity: 0 }, { height: "50px", opacity: 1 }]); input.focus(); }
    else { input.value = ""; refresh("#list", activityList()); }
  },
  filter(id) {
    state.filter = id;
    find(".chips").querySelectorAll("button").forEach((el) => el.setAttribute("aria-pressed", el.dataset.act === `filter:${id}`));
    refresh("#list", activityList(find("#search").value));
    find("#list").querySelectorAll("[data-in]").forEach((el, i) => animate(el, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { delay: i * 35 }));
  },
};
