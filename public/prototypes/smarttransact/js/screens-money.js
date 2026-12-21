// Moving money: send, review, sent, swap, swapped, add money and deposited.
import { icon } from "./icons.js";
import { blocks, box, button, cta, facts, head, keypad, mark, ox, paper } from "./parts.js";
import { escape, initials, money, person, quote, state } from "./state.js";

/** The typed amount with thousands separators, keeping a half-typed decimal. */
export const typed = (text) => {
  const [whole, cents] = (text || "0").split(".");
  return Number(whole).toLocaleString("en-US") + (cents === undefined ? "" : `.${cents}`);
};

export const sendCheck = () => {
  const value = parseFloat(state.send.amount) || 0;
  const over = value > state.wallets.c;
  const past = value > state.settings.limit;
  const message = over ? `That is more than your ₵${money(state.wallets.c)} balance`
    : past ? `Your limit is ₵${state.settings.limit.toLocaleString("en-US")} a day` : `You have ₵${money(state.wallets.c)} in e-cedi`;
  return { value, ok: value > 0 && !over && !past, bad: over || past, message };
};

const face = () => `<span class="avatar dark" data-move="face">${initials(person().name)}</span>`;

export const send = () => {
  const check = sendCheck();
  return `
  ${paper}
  <div class="fg pad">
    ${head("Send money", "home")}
    <button class="payee" data-act="sheet:people">${face()}<span class="row-text"><b data-move="payee">${person().name}</b><small>${person().phone}</small></span><em>Change</em></button>
    <div class="typing"><div class="big-amount" aria-live="polite"><span data-move="amount"><i>₵</i><span id="typed">${typed(state.send.amount)}</span></span></div>
    <p id="check" class="${check.bad ? "bad" : ""}" data-in>${check.message}</p></div>
    <button class="note" data-act="sheet:note" data-in>${icon("pencil-line", 16)}<span>${escape(state.send.note) || "Add a note"}</span></button>
    ${keypad()}
    ${cta("Continue", "go:review", { disabled: !check.ok })}
  </div>`;
};

export const review = () => {
  const { value } = sendCheck();
  return `
  ${paper}
  <div class="fg pad">
    ${head("Check and send", "send")}
    <div class="payee plain">${face()}<span class="row-text"><b data-move="payee">${person().name}</b><small>${person().last}</small></span></div>
    <div class="review-amount"><span data-move="amount"><i>₵</i>${money(value)}</span></div>
    <div class="panel">${facts([["Phone number", person().phone], ["From", "e-cedi wallet"], ["Note", escape(state.send.note) || "None"], ["Fee", '<span class="green">Free</span>'], ["Arrives", "Instantly"], ["Balance after", `₵${money(state.wallets.c - value)}`]])}</div>
    <p class="warn" data-in>${icon("info", 18)}Transfers can't be reversed. Make sure you know the person you're paying.</p>
    ${cta("Confirm with Face ID", "confirm", { before: icon("scan-face", 20) })}
  </div>`;
};

const receipt = ({ symbol = "₵", value, line, rows, actions }) => `
  ${ox(blocks(-120, -120, 700, "#5E0508", "#560306"), 'data-grow="cta"')}
  <div class="fg pad light-text receipt">
    <span class="join">${mark(92, false)}</span>
    <h1><span data-move="amount"><i>${symbol}</i>${money(value)}</span></h1>
    <p class="lead" data-in>${line}</p>
    ${facts(rows)}
    <div class="stack">${actions}</div>
  </div>`;

export const sent = () => receipt({
  value: state.send.last, line: `Sent to ${person().name}`,
  rows: [["Date", "14 Aug, 9:41 AM"], ["Note", escape(state.send.note) || "None"], ["Reference", state.transactions[0].ref], ["e-cedi balance", `₵${money(state.wallets.c)}`]],
  actions: button("Done", "go:home", "white") + button("Share receipt", "sheet:share", "ghost", icon("share", 19)),
});

const FLAGS = {
  n: `<svg class="flag" viewBox="0 0 36 36" role="img" aria-label="Nigeria"><path fill="#fff" d="M0 0h36v36H0z"/><path fill="#0B7A43" d="M0 0h12v36H0zM24 0h12v36H24z"/></svg>`,
  c: `<svg class="flag" viewBox="0 0 36 36" role="img" aria-label="Ghana"><path fill="#CE1126" d="M0 0h36v12H0z"/><path fill="#FCD116" d="M0 12h36v12H0z"/><path fill="#006B3F" d="M0 24h36v12H0z"/><path d="M18 12.2l1.4 4.1h4.3l-3.5 2.6 1.3 4.1-3.5-2.5-3.5 2.5 1.3-4.1-3.5-2.6h4.3z" fill="#111"/></svg>`,
};
const WALLET = { n: ["Naira", "₦"], c: ["e-cedi", "₵"] };

const side = (id, label, value, key) => `
  <div class="swap-side" data-side="${id}"><p><span>${label}</span><span class="held ${key === "from" && quote().over ? "bad" : ""}">You have ${WALLET[id][1]}${money(state.wallets[id])}</span></p>
  <div>${FLAGS[id]}<b>${WALLET[id][0]}</b><strong><i>${WALLET[id][1]}</i><span id="${key}">${value}</span></strong></div></div>`;

export const swapSides = () => {
  const [from, to] = state.swap.toNaira ? ["c", "n"] : ["n", "c"];
  return side(from, "You swap", typed(state.swap.amount), "from") + side(to, "You get", money(quote().result), "to");
};

export const swap = () => `
  ${paper}
  <div class="fg pad">
    ${head("Swap currency", "home")}
    <div class="swap" data-in><div id="sides">${swapSides()}</div><button class="turnover" data-act="turn" aria-label="Switch direction">${icon("arrow-down-up", 20)}</button></div>
    ${facts([["Rate", "₦90.00 = ₵1.00"], ["Fee", '<span class="green">Free</span>']])}
    <span class="space"></span>
    ${keypad()}
    ${cta(state.swap.toNaira ? "Swap to naira" : "Swap to e-cedi", "doSwap", { disabled: !quote().ok })}
  </div>`;

export const swapped = () => {
  const { toNaira, last } = state.swap;
  const [a, b] = toNaira ? ["₵", "₦"] : ["₦", "₵"];
  return receipt({
    symbol: b, value: last.result, line: `Added to your ${toNaira ? "naira" : "e-cedi"} wallet`,
    rows: [["You swapped", a + money(last.value)], ["Rate", "₦90.00 = ₵1.00"], ["Fee", "Free"], [toNaira ? "Naira balance" : "e-cedi balance", b + money(state.wallets[toNaira ? "n" : "c"])]],
    actions: button("Done", "go:home", "white") + button("Swap again", "go:swap", "ghost"),
  });
};

const way = (id, glyph, title, text) => `<button class="way" data-act="sheet:deposit:${id}" data-in><span class="tile">${icon(glyph, 20)}</span><span class="row-text"><b>${title}</b><small>${text}</small></span>${icon("chevron-right", 20)}</button>`;

export const add = () => `
  ${paper}
  <div class="fg pad">
    ${head("Add money", "home")}
    <section class="account">${box("ox", "inset:0;border-radius:24px;background:#4D0000", blocks(110, -20, 360, "#660609", "#5A0407"))}
      <b data-in>Bank transfer</b><p data-in>Send to this account and it lands in your wallet instantly.</p>
      <small data-in>Account number</small><strong data-in>123 456 7890</strong><p data-in>Peter Amar, SmartTransact</p>
      <button class="btn white" data-act="copy" id="copy" data-in>${icon("copy", 18)}Copy number</button></section>
    <h2 data-in>Other ways</h2>
    ${way("momo", "smartphone", "Mobile money", "Approve the prompt on your phone")}
    ${way("card", "credit-card", "Debit card", "Card ending 3221 or a new one")}
    ${way("agent", "store", "Cash at an agent", "Show your code and hand over cash")}
  </div>`;

export const deposited = () => receipt({
  value: state.deposit.amount, line: "Added to your e-cedi wallet",
  rows: [["From", state.deposit.from], ["Date", "14 Aug, 9:41 AM"], ["Fee", "Free"], ["e-cedi balance", `₵${money(state.wallets.c)}`]],
  actions: button("Done", "go:home", "white") + button("Send money", "go:send", "ghost"),
});
