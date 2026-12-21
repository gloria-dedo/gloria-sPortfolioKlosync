// The tabs: home, transactions, cards, stats and settings.
import { icon } from "./icons.js";
import { blocks, box, head, mark, paper, row } from "./parts.js";
import { CURRENCIES, cardSpend, money, months, state, totalIn } from "./state.js";

/** Whole number large, decimals and symbol quieter. */
export const amount = (symbol, value) => {
  const [whole, cents] = money(value).split(".");
  return `<i>${symbol}</i>${whole}<i>.${cents}</i>`;
};
export const balance = () => (state.hidden ? "••••••" : amount(CURRENCIES[state.currency].symbol, totalIn(state.currency)));

const PAY = [["airtime", "smartphone", "Airtime"], ["data", "signal", "Data"], ["shopping", "shopping-bag", "Shopping"], ["cable", "tv", "Cable"], ["electricity", "zap", "Electricity"], ["bills", "receipt-text", "Bills"]];

export const home = () => `
  ${box("ox", "inset:0 0 auto;height:392px;background:#4D0000", blocks(70, -46, 470, "#5F0509", "#570307"), 'data-grow="ox"')}
  ${box("paper", "inset:372px 0 0;border-radius:26px 26px 0 0;background:#fff")}
  <div class="fg">
    <div class="home-top">
      <div class="hello" data-in>
        <button class="avatar rose" data-act="go:settings" aria-label="Your profile"><span data-move="me">PA</span></button><b>Hi, Peter</b>
        <button class="tap" data-act="sheet:notifications" aria-label="Notifications">${icon("bell")}${state.unread ? '<span class="dot"></span>' : ""}</button>
      </div>
      <div class="label" data-in>Total balance<button class="tap" data-act="hide" id="eye" aria-label="${state.hidden ? "Show" : "Hide"} balance">${icon(state.hidden ? "eye-off" : "eye", 18)}</button></div>
      <div class="balance" id="balance" data-in>${balance()}</div>
      <div class="segments" role="group" aria-label="Show balance in" data-in style="--at:${state.currency}">
        ${CURRENCIES.map((c, i) => `<button data-act="currency:${i}" aria-pressed="${i === state.currency}">${c.symbol} ${c.name}</button>`).join("")}
      </div>
      <div class="actions" data-in>
        <button data-act="go:add">${icon("plus", 19, 2)}Add</button>
        <button data-act="go:send">${box("cta", "inset:0")}<span>${icon("send", 19, 2)}Send</span></button>
        <button data-act="go:swap">${icon("arrow-left-right", 19, 2)}Swap</button>
      </div>
    </div>
    <div class="home-sheet">
      <h2 data-in>Pay for</h2>
      <div class="pay" data-in>${PAY.map(([id, glyph, label]) => `<button data-act="sheet:pay:${id}">${icon(glyph, 23)}${label}</button>`).join("")}</div>
      <div class="between" data-in><h2>Transactions</h2><button class="text-link" data-act="go:activity">See all</button></div>
      ${state.transactions.map((t) => row(t, { fresh: t.fresh })).join("")}
    </div>
  </div>`;

const FILTERS = [["all", "All"], ["in", "Money in"], ["out", "Money out"]];

export const activityList = (search = "") => {
  const found = state.transactions.filter((t) =>
    (state.filter === "all" || (state.filter === "in") === t.amount > 0) && t.name.toLowerCase().includes(search.toLowerCase()));
  if (!found.length) return `<p class="empty">No transactions match "${search.replace(/[<>&"]/g, "")}".</p>`;
  let day = "";
  return found.map((t) => (t.day === day ? "" : `<h3 data-in>${(day = t.day)}</h3>`) + row(t, { day: false })).join("");
};

export const activity = () => {
  const sum = (test) => state.transactions.filter((t) => test(t.amount)).reduce((total, t) => total + Math.abs(t.amount), 0);
  return `
  ${paper}
  <div class="fg pad scroll">
    ${head("Transactions", "home", `<button class="tap" data-act="search" aria-label="Search">${icon("search")}</button>`)}
    <input id="search" class="search" type="search" placeholder="Search by name" aria-label="Search transactions" hidden>
    <div class="chips" data-in>${FILTERS.map(([id, label]) => `<button data-act="filter:${id}" aria-pressed="${state.filter === id}">${label}</button>`).join("")}</div>
    <div class="totals" data-in><span><small>In, August</small><b class="num">${amount("₵", sum((n) => n > 0))}</b></span><span><small>Out, August</small><b class="num">${amount("₵", sum((n) => n < 0))}</b></span></div>
    <div id="list">${activityList()}</div>
  </div>`;
};

const CARDS = [
  { digits: "3221", number: "5061 4400 1286 3221", name: "Peter Amar", exp: "01/29", cvv: "418", bg: "#4D0000", deco: blocks(120, -40, 330, "#D9242F", "#8E0F18") },
  { digits: "7768", number: "5061 4400 9034 7768", name: "Online card", exp: "06/28", cvv: "205", bg: "#1C1011", deco: blocks(120, -40, 330, "#38272A", "#2A1B1D") },
];

const bankCard = (c, i) => `
  <button class="slot ${state.cards.front === i ? "front" : "rear"} ${state.cards.frozen[i] ? "frozen" : ""}" data-act="card:${i}" data-card="${i}" aria-label="${c.name}, ending ${c.digits}">
    <span class="flip">
      <span class="bank-card face">${box(state.cards.front === i ? "ox" : "rear", `inset:0;border-radius:22px;background:${c.bg}`, c.deco)}
        <span class="card-top">${mark(26, false)}<span class="turn">${icon("wifi")}</span></span>
        <span class="card-end"><span><b>•••• ${c.digits}</b><small>${c.name}</small></span><small>Exp ${c.exp}</small></span>
        <span class="frost">${icon("snowflake", 34)}</span></span>
      <span class="bank-card face behind" style="background:${c.bg}"><span class="strip"></span><span class="card-end"><span><b>${c.number}</b><small>Exp ${c.exp}</small></span><small>CVV ${c.cvv}</small></span></span>
    </span>
  </button>`;

export const cards = () => {
  const { front, frozen, limit } = state.cards;
  const spent = cardSpend();
  const controls = [["freeze", "snowflake", frozen[front] ? "Unfreeze" : "Freeze"], ["flip", "eye", "Details"], ["sheet:pin", "hash", "PIN"], ["sheet:cardLimit", "sliders-horizontal", "Limits"]];
  return `
  ${paper}
  <div class="fg pad">
    ${head("Cards", "", `<button class="tap soft" data-act="sheet:newCard" aria-label="Add a card">${icon("plus")}</button>`)}
    <div class="deck">${CARDS.map(bankCard).join("")}</div>
    <div class="controls" data-in>${controls.map(([act, glyph, label]) => `<button data-act="${act}" id="c-${act.replace("sheet:", "")}"><span>${icon(glyph)}</span><em>${label}</em></button>`).join("")}</div>
    <div class="limit" data-in><p><b>₵${spent.toLocaleString("en-US")} spent in August</b><span id="limit-label">₵${limit.toLocaleString("en-US")} limit</span></p><span class="bar"><span id="limit-bar" style="width:${Math.min((spent / limit) * 100, 100)}%"></span></span></div>
    ${state.transactions.filter((t) => t.kind === "store" || t.kind === "online").slice(0, 2).map((t) => row(t)).join("")}
  </div>`;
};

export const categories = () => {
  const month = months()[state.month];
  return month.parts.map(([name, value]) => `
    <button class="category" data-act="go:activity"><span>${name}<b>₵${money(value)}</b></span><span class="bar"><span style="width:${(value / month.total) * 100}%"></span></span></button>`).join("");
};

export const stats = () => {
  const all = months();
  const peak = Math.max(...all.map((m) => m.total));
  const month = all[state.month];
  return `
  ${paper}
  <div class="fg pad">
    ${head("Stats")}
    <p class="muted" id="month-name" data-in>Spent in ${month.name}</p>
    <div class="total num" id="month-total" data-in>${amount("₵", month.total)}</div>
    <p class="muted" data-in>₵${money(all.reduce((sum, m) => sum + m.total, 0))} over the last 6 months</p>
    <div class="chart" role="group" aria-label="Spending by month">${all.map((m, i) => `
      <button data-act="month:${i}" aria-pressed="${i === state.month}" aria-label="${m.name}, ₵${money(m.total)}"><span class="column" style="height:${(m.total / peak) * 178}px"></span>${m.short}</button>`).join("")}</div>
    <h2 data-in>Where it went</h2>
    <div id="categories" data-in>${categories()}</div>
  </div>`;
};

const setting = (act, glyph, label, value) => `<button class="setting" data-act="${act}" data-in>${icon(glyph, 21)}<span>${label}</span><em>${value}</em>${icon("chevron-right", 18)}</button>`;

export const settings = () => `
  ${paper}
  <div class="fg pad">
    ${head("Settings")}
    <button class="profile" data-act="sheet:profile">${box("ox", "inset:0;border-radius:22px;background:#4D0000", blocks(120, -40, 330, "#660609", "#5A0407"))}
      <span class="avatar rose"><span data-move="me">PA</span></span><span class="row-text"><b>Peter Amar</b><small>peter@example.com</small></span></button>
    <h2 data-in>Security</h2>
    <button class="setting" data-act="faceId" role="switch" aria-checked="${state.settings.face}" data-in>${icon("scan-face", 21)}<span>Face ID</span><span class="switch"></span></button>
    ${setting("sheet:changePin", "key-round", "Transaction PIN", "")}
    ${setting("sheet:dailyLimit", "shield-check", "Transfer limit", `₵${state.settings.limit.toLocaleString("en-US")} a day`)}
    <h2 data-in>Preferences</h2>
    ${setting("sheet:mainCurrency", "coins", "Main currency", CURRENCIES[state.currency].name)}
    ${setting("sheet:notify", "bell", "Notifications", state.settings.notify)}
    ${setting("sheet:help", "circle-help", "Help", "")}
    ${setting("signOut", "log-out", "Sign out", "")}
  </div>`;
