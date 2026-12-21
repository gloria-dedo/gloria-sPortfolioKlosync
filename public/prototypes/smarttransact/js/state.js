// The prototype's data. Every screen reads from here, so balances, receipts and stats always agree.

/** Naira and cedi per unit; sample rates. */
const NAIRA_PER_CEDI = 90;
const CEDI_PER_DOLLAR = 11.84;

export const CURRENCIES = [
  { id: "c", symbol: "₵", name: "Cedi", rate: 1 },
  { id: "n", symbol: "₦", name: "Naira", rate: NAIRA_PER_CEDI },
  { id: "d", symbol: "$", name: "Dollar", rate: 1 / CEDI_PER_DOLLAR },
];

export const PEOPLE = [
  { id: "kofi", name: "Kofi Boateng", phone: "024 555 0142", last: "You last paid Kofi on 28 July" },
  { id: "ama", name: "Ama Mensah", phone: "020 555 0187", last: "You last paid Ama on 5 August" },
  { id: "yaw", name: "Yaw Owusu", phone: "027 555 0119", last: "You last paid Yaw on 19 July" },
  { id: "efua", name: "Efua Asante", phone: "050 555 0164", last: "You haven't paid Efua before" },
];

/** Spend per month before August, as [transfers, in store, online]. August is added up from the transactions. */
const PAST_MONTHS = [
  ["Mar", "March", 4200, 2980, 2000],
  ["Apr", "April", 5000, 3920, 2500],
  ["May", "May", 3600, 2736, 1900],
  ["Jun", "June", 6200, 3840, 2700],
  ["Jul", "July", 4480, 3200, 2200],
];

export const state = {
  picked: null, // amount chosen in the open sheet
  wallets: { c: 12400, n: 280800, d: 125 },
  currency: 0,
  hidden: false,
  unread: true,
  send: { to: "kofi", amount: "250", note: "Lunch and transport", last: 250 },
  swap: { toNaira: false, amount: "5000", last: { value: 5000, result: 55.56 } },
  deposit: { amount: 10000, from: "Bank transfer" },
  filter: "all",
  month: 5,
  cards: { front: 0, frozen: [false, false], flipped: false, limit: 8000 },
  settings: { face: true, limit: 20000, notify: "All" },
  transactions: [
    { id: 1, icon: "store", name: "Makola Mart", day: "13 August", time: "1:12 PM", amount: -3300, kind: "store", ref: "ST 4471 1986" },
    { id: 2, icon: "landmark", name: "Bank deposit", day: "13 August", time: "2:00 AM", amount: 10000, kind: "in", ref: "ST 4471 1920" },
    { id: 3, icon: "shopping-bag", name: "Online shopping", day: "12 August", time: "11:00 PM", amount: -2300, kind: "online", ref: "ST 4471 1874" },
    { id: 4, icon: "arrow-up-right", name: "Ama Mensah", day: "5 August", time: "10:00 AM", amount: -5400, kind: "transfer", ref: "ST 4471 1502" },
  ],
};

export const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const round = (n) => Math.round(n * 100) / 100;
export const person = () => PEOPLE.find((p) => p.id === state.send.to);
export const initials = (name) => name.split(" ").map((w) => w[0]).join("");
export const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Everything the user holds, in cedi. */
export const totalInCedi = () =>
  state.wallets.c + state.wallets.n / NAIRA_PER_CEDI + state.wallets.d * CEDI_PER_DOLLAR;
export const totalIn = (index) => round(totalInCedi() * CURRENCIES[index].rate);

export const signed = (n) => `${n < 0 ? "−" : "+"}₵${money(Math.abs(n))}`;

/** Record a movement of cedi: updates the wallet and puts the transaction at the top of the list. */
export function record({ icon, name, amount, kind }) {
  state.wallets.c = round(state.wallets.c + amount);
  const id = state.transactions.length + 1;
  const entry = { id, icon, name, day: "14 August", time: "9:41 AM", amount, kind, ref: `ST 4471 ${2090 + id}`, fresh: true };
  state.transactions.unshift(entry);
  state.unread = true;
  return entry;
}

export function months() {
  const spent = (kind) => state.transactions.filter((t) => t.kind === kind).reduce((sum, t) => sum - t.amount, 0);
  const august = ["Aug", "August", spent("transfer"), spent("store"), spent("online"), spent("bill")];
  return [...PAST_MONTHS, august].map(([short, name, transfer, store, online, bill = 0]) => ({
    short, name, total: transfer + store + online + bill,
    parts: [["Transfers", transfer], ["In store", store], ["Online shopping", online], ["Bills", bill]].filter(([, v]) => v > 0),
  }));
}

export const cardSpend = () =>
  -state.transactions.filter((t) => t.kind === "store" || t.kind === "online").reduce((sum, t) => sum + t.amount, 0);

/** What a swap of the typed amount would give, and whether the wallet covers it. */
export function quote() {
  const { toNaira, amount } = state.swap;
  const value = parseFloat(amount) || 0;
  const result = round(toNaira ? value * NAIRA_PER_CEDI : value / NAIRA_PER_CEDI);
  const held = toNaira ? state.wallets.c : state.wallets.n;
  return { value, result, over: value > held, ok: value >= 1 && value <= held };
}
