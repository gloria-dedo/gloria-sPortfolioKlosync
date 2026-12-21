// Send, swap and add money.
import { find, go, refresh } from "./app.js";
import { icon } from "./icons.js";
import { animate, wait } from "./motion.js";
import { closeSheet, toast } from "./overlay.js";
import { sendCheck, swapSides, typed } from "./screens-money.js";
import { sheetFind } from "./select.js";
import { DEPOSITS } from "./sheets.js";
import { money, person, quote, record, round, state } from "./state.js";

let confirming = false;

/** Type into a money field, allowing two decimals. */
function type(text, key) {
  if (key === "del") return text.slice(0, -1);
  if (key === ".") return text.includes(".") ? text : `${text || "0"}.`;
  if (text.split(".")[1]?.length === 2 || text.replace(".", "").length >= 8) return text;
  return text === "0" ? key : text + key;
}

/** Face ID check: the button closes to a circle, scans, then ticks. */
async function scan() {
  const cta = find("#cta");
  cta.classList.add("scanning");
  cta.querySelector(".cta-label").innerHTML = icon("scan-face", 28, 1.8);
  await wait(1000);
  cta.querySelector(".cta-label").innerHTML = icon("check", 28, 2.6);
  animate(cta.querySelector(".cta-label"), [{ transform: "scale(.4)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320 });
  await wait(420);
}

async function done(text) {
  await closeSheet();
  toast(text);
}

export const moneyActions = {
  // Send
  key(key) {
    const swapping = !!find(".swap");
    const flow = swapping ? state.swap : state.send;
    flow.amount = type(flow.amount, key);
    const field = find(swapping ? "#from" : "#typed");
    field.textContent = typed(flow.amount);
    animate(field, [{ transform: "translateY(6px)", opacity: 0.5 }, { transform: "none", opacity: 1 }], { duration: 200 });
    if (swapping) {
      const q = quote();
      find("#to").textContent = money(q.result);
      find(".held").classList.toggle("bad", q.over);
      find("#cta").disabled = !q.ok;
    } else {
      const check = sendCheck();
      find("#check").textContent = check.message;
      find("#check").classList.toggle("bad", check.bad);
      find("#cta").disabled = !check.ok;
      if (check.bad) animate(find(".big-amount"), [0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 340 });
    }
  },
  async person(id) {
    state.send.to = id;
    await closeSheet();
    const p = person();
    const payee = find(".payee");
    payee.querySelector(".avatar").textContent = p.name.split(" ").map((w) => w[0]).join("");
    payee.querySelector("b").textContent = p.name;
    payee.querySelector("small").textContent = p.phone;
    animate(payee, [{ transform: "scale(.97)", opacity: 0.4 }, { transform: "none", opacity: 1 }]);
  },
  async saveNote() {
    state.send.note = sheetFind("#note-text").value.trim();
    await closeSheet();
    find(".note span").textContent = state.send.note || "Add a note";
  },
  async confirm() {
    if (confirming) return;
    confirming = true;
    await scan();
    state.send.last = sendCheck().value;
    record({ icon: "arrow-up-right", name: person().name, amount: -state.send.last, kind: "transfer" });
    await go("sent");
    confirming = false;
  },
  async copyReceipt() {
    await navigator.clipboard?.writeText(`SmartTransact receipt: ₵${money(state.send.last)} to ${person().name}, ${state.transactions[0].ref}`).catch(() => {});
    done("Receipt copied");
  },
  saveReceipt() {
    const file = new Blob([`SmartTransact receipt (sample)\n₵${money(state.send.last)} to ${person().name}\n14 August, 9:41 AM\n${state.transactions[0].ref}\n`], { type: "text/plain" });
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: "smarttransact-receipt.txt" });
    link.click();
    URL.revokeObjectURL(link.href);
    done("Receipt saved");
  },

  // Swap
  turn() {
    state.swap.toNaira = !state.swap.toNaira;
    state.swap.amount = state.swap.toNaira ? "500" : "5000";
    refresh("#sides", swapSides());
    const [a, b] = find("#sides").children;
    animate(a, [{ transform: "translateY(108px)" }, { transform: "none" }], { duration: 520 });
    animate(b, [{ transform: "translateY(-108px)" }, { transform: "none" }], { duration: 520 });
    const button = find(".turnover");
    button.style.rotate = `${(parseFloat(button.style.rotate) || 0) + 180}deg`;
    find(".cta-label").textContent = state.swap.toNaira ? "Swap to naira" : "Swap to e-cedi";
    find("#cta").disabled = !quote().ok;
  },
  doSwap() {
    const { toNaira } = state.swap;
    const { value, result } = quote();
    const { wallets } = state;
    wallets.c = round(wallets.c + (toNaira ? -value : result));
    wallets.n = round(wallets.n + (toNaira ? result : -value));
    state.swap.last = { value, result };
    go("swapped");
  },

  // Add money
  copy() {
    navigator.clipboard?.writeText("1234567890").catch(() => {});
    refresh("#copy", `${icon("check", 18, 2.4)}Copied`);
    setTimeout(() => find("#copy") && refresh("#copy", `${icon("copy", 18)}Copy number`), 1800);
  },
  async deposit(id) {
    const value = state.picked ?? 500;
    state.picked = null;
    state.deposit = { amount: value, from: DEPOSITS[id][0] };
    record({ icon: id === "momo" ? "smartphone" : id === "card" ? "credit-card" : "store", name: DEPOSITS[id][0], amount: value, kind: "in" });
    await closeSheet();
    go("deposited");
  },
};
