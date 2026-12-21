// Bottom sheets: the smaller tasks that open over a screen.
import { icon } from "./icons.js";
import { button, facts, tile } from "./parts.js";
import { CURRENCIES, PEOPLE, escape, initials, money, person, signed, state } from "./state.js";

const title = (text, sub = "") => `<h2 class="sheet-title">${text}</h2>${sub ? `<p class="muted">${sub}</p>` : ""}`;
const done = (label = "Done") => button(label, "close", "red");
const options = (act, list) => `<div class="options">${list.map(([value, label, on]) => `<button data-act="${act}:${value}" aria-pressed="${on}">${label}${icon("check", 20, 2.2)}</button>`).join("")}</div>`;
const amounts = (list) => `<div class="amounts" role="group" aria-label="Amount">${list.map((n, i) => `<button data-act="pick:${n}" aria-pressed="${i === 1}">₵${n.toLocaleString("en-US")}</button>`).join("")}</div>`;
const slider = (id, value, max, step) => `
  <output class="slider-value num" id="${id}-value">₵${value.toLocaleString("en-US")}</output>
  <input class="slider" type="range" id="${id}" min="${step}" max="${max}" step="${step}" value="${value}" aria-label="Limit" style="--fill:${(value / max) * 100}%">`;
const pinPad = (act) => `<div class="pins" id="pins"><span></span><span></span><span></span><span></span></div>
  <div class="keypad small">${["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((k) => (k ? `<button data-act="${act}:${k}" aria-label="${k === "del" ? "Delete" : k}">${k === "del" ? icon("delete", 24) : k}</button>` : "<span></span>")).join("")}</div>`;

const BILLS = {
  airtime: ["Airtime", "smartphone", "For 024 555 0142", [10, 20, 50, 100]],
  data: ["Data bundle", "signal", "For 024 555 0142", [15, 30, 60, 120]],
  shopping: ["Gift card", "shopping-bag", "Spend it at any partner shop", [50, 100, 200, 500]],
  cable: ["Cable TV", "tv", "Smartcard 7023 555 018", [65, 99, 185, 340]],
  electricity: ["Electricity", "zap", "Prepaid meter 0145 5550 27", [50, 100, 200, 300]],
  bills: ["Water bill", "receipt-text", "Account 5550 1420", [40, 80, 120, 160]],
};
const DEPOSITS = {
  momo: ["Mobile money", "We'll send a prompt to 024 555 0142."],
  card: ["Debit card", "From your card ending 3221."],
  agent: ["Cash at an agent", "Show code 482 913 at any agent."],
};

export const SHEETS = {
  terms: () => title("Terms") + `<p>This is a design prototype, so there is no real account or money here. In the finished app, the full terms open in this sheet, and you can read them without losing what you typed.</p>` + done("Got it"),
  privacy: () => title("Privacy Policy") + `<p>This prototype keeps nothing. Anything you type stays on this page and disappears when you reload it.</p>` + done("Got it"),
  forgot: () => title("Reset your password", "We'll email a reset link to peter@example.com.") + button("Send reset link", "toast:Reset link sent", "red") + button("Cancel", "close", "soft"),
  notifications: () => title("Notifications") + state.transactions.slice(0, 3).map((t) => `
    <button class="row" data-act="transaction:${t.id}">${tile(t.icon)}<span class="row-text"><b>${t.amount > 0 ? "Money in" : "Payment made"}</b><small>${escape(t.name)}, ${t.day.replace("August", "Aug")}</small></span><span class="row-amount ${t.amount > 0 ? "in" : ""}">${signed(t.amount)}</span></button>`).join("") + done(),
  transaction: (id) => {
    const t = state.transactions.find((entry) => entry.id === Number(id));
    return `<div class="sheet-lead">${tile(t.icon)}<strong class="num ${t.amount > 0 ? "in" : ""}">${signed(t.amount)}</strong><span>${escape(t.name)}</span></div>` +
      facts([["Date", `${t.day}, ${t.time}`], ["Status", "Complete"], ["Fee", "Free"], ["Reference", t.ref]]) + done();
  },
  pay: (id) => {
    const [name, glyph, detail, list] = BILLS[id];
    return `<div class="sheet-lead">${tile(glyph)}<span class="h">${name}</span><span class="muted">${detail}</span></div>${amounts(list)}` + button(`Pay ₵${list[1]}`, `payBill:${id}`, "red");
  },
  deposit: (id) => title(...DEPOSITS[id]) + amounts([100, 500, 1000, 2000]) + button("Add ₵500", `deposit:${id}`, "red"),
  people: () => title("Send to") + `<div class="people">${PEOPLE.map((p) => `<button class="row" data-act="person:${p.id}" aria-pressed="${p.id === state.send.to}"><span class="avatar dark">${initials(p.name)}</span><span class="row-text"><b>${p.name}</b><small>${p.phone}</small></span>${icon("check", 20, 2.2)}</button>`).join("")}</div>`,
  note: () => title("Add a note", `${person().name.split(" ")[0]} will see this.`) + `<input class="search" id="note-text" maxlength="28" aria-label="Note" value="${escape(state.send.note)}">` + button("Save note", "saveNote", "red"),
  share: () => title("Share receipt", `₵${money(state.send.last)} to ${person().name}`) + button("Copy receipt", "copyReceipt", "red", icon("copy", 19)) + button("Save as a file", "saveReceipt", "soft", icon("download", 19)),
  pin: () => title("Card PIN", "Only you can see this.") + `<div class="pin-digits num"><span>4</span><span>0</span><span>7</span><span>2</span></div>` + done("Hide PIN"),
  cardLimit: () => title("Monthly card limit") + slider("cardLimit", state.cards.limit, 20000, 500) + button("Save limit", "saveCardLimit", "red"),
  dailyLimit: () => title("Daily transfer limit") + slider("dailyLimit", state.settings.limit, 50000, 1000) + button("Save limit", "saveDailyLimit", "red"),
  newCard: () => title("Get a new card", "Virtual cards are free and ready in seconds.") + button("Create a virtual card", "toast:We'll let you know when it's ready", "red") + button("Not now", "close", "soft"),
  profile: () => title("Peter Amar", "peter@example.com") + facts([["Phone", "024 555 0100"], ["Account number", "123 456 7890"], ["Member since", "March 2026"]]) + done(),
  changePin: () => title("Choose a new PIN", "Pick four digits you'll remember.") + pinPad("pin"),
  mainCurrency: () => title("Main currency", "Your total balance shows in this currency.") + options("mainCurrency", CURRENCIES.map((c, i) => [i, `${c.symbol}  ${c.name}`, i === state.currency])),
  notify: () => title("Notifications") + options("notify", ["All", "Money in only", "None"].map((n) => [n, n, n === state.settings.notify])),
  help: () => title("Help") + [["How long do transfers take?", "They arrive instantly, any time of day."], ["Can I cancel a transfer?", "No. Check the name and number before you confirm."], ["What does it cost?", "Sending, swapping and adding money are free."]].map(([q, a]) => `<details><summary>${q}${icon("chevron-right", 18)}</summary><p>${a}</p></details>`).join("") + done(),
};
export { BILLS, DEPOSITS };
