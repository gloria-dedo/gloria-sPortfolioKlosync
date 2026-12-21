// Markup shared by the screens.
import { icon } from "./icons.js";
import { escape, signed } from "./state.js";

/** One of the two slanted blocks of the SmartTransact mark. */
const block = (attrs = "") => `<svg class="block" ${attrs} aria-hidden="true" viewBox="0 0 100 47.6" preserveAspectRatio="none"><path fill="currentColor" d="M50 0H100L50 47.6H0Z"/></svg>`;

export const mark = (size, moves = true) =>
  `<span class="mark" style="--w:${size}px">${block(moves ? 'data-move="top"' : "")}${block(moves ? 'data-move="bottom"' : "")}</span>`;

/** The mark blown up as a background, cropped by its surface. */
export const blocks = (x, y, w, top, bottom = top, attrs = ["", ""]) => `
  <span class="deco" style="left:${x}px;top:${y}px;width:${w}px;color:${top}">${block(attrs[0])}</span>
  <span class="deco" style="left:${x}px;top:${y + w * 0.488}px;width:${w}px;color:${bottom}">${block(attrs[1])}</span>`;

export const box = (key, style = "", inner = "", attrs = "") => `<i class="box" data-box="${key}" ${attrs} style="${style}">${inner}</i>`;

export const paper = box("paper", "inset:0;background:#fff");
export const ox = (inner = blocks(-60, -150, 620, "#5E0508", "#560306"), attrs = "") => box("ox", "inset:0;background:#4D0000", inner, attrs);

export const head = (title, back, right = "") => `
  <header class="head" data-in>
    ${back ? `<button class="tap" data-act="back:${back}" aria-label="Back">${icon("arrow-left")}</button>` : ""}
    <h1 class="${back ? "h-sub" : "h-main"}">${title}</h1>${right}
  </header>`;

/** The main action of a screen. Its red surface is shared, so it can morph into the next one. */
export const cta = (label, act, { disabled = false, before = "" } = {}) => `
  <button class="cta" id="cta" data-act="${act}" ${disabled ? "disabled" : ""}>${box("cta", "inset:0")}<span class="cta-label">${before}${label}</span></button>`;

export const button = (label, act, look, before = "") => `<button class="btn ${look}" data-act="${act}" data-in>${before}${label}</button>`;

export const tile = (name) => `<span class="tile">${icon(name, 20)}</span>`;

export const row = (t, { day = true, fresh = false } = {}) => `
  <button class="row" data-act="transaction:${t.id}" data-in ${fresh ? "data-fresh" : ""}>
    ${tile(t.icon)}
    <span class="row-text"><b>${escape(t.name)}</b><small>${day ? `${t.day.replace("August", "Aug")}, ` : ""}${t.time}</small></span>
    <span class="row-amount ${t.amount > 0 ? "in" : ""}">${signed(t.amount)}</span>
  </button>`;

export const facts = (pairs) => `<dl class="facts">${pairs.map(([k, v]) => `<div data-in><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;

export const keypad = () => `
  <div class="keypad" data-in>${["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "del"]
    .map((k) => `<button data-act="key:${k}" aria-label="${k === "del" ? "Delete" : k === "." ? "Decimal point" : k}">${k === "del" ? icon("delete", 26) : k}</button>`).join("")}</div>`;
