// Opens and closes the bottom sheet and the toast.
import { animate, EASE } from "./motion.js";
import { SHEETS } from "./sheets.js";

const sheet = document.getElementById("sheet");
const scrim = document.getElementById("scrim");
const toastEl = document.getElementById("toast");
const screens = document.getElementById("screens");
let opener = null;

export function openSheet(name, arg) {
  const swap = !sheet.hidden;
  if (!swap) opener = document.activeElement;
  sheet.innerHTML = `<span class="grab"></span>${SHEETS[name](arg)}`;
  sheet.hidden = scrim.hidden = false;
  screens.inert = true;
  if (!swap) animate(scrim, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  animate(sheet, [{ transform: "translateY(100%)" }, { transform: "none" }], { duration: 520, easing: EASE });
  [...sheet.children].forEach((el, i) => animate(el, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { delay: 110 + i * 35 }));
  sheet.querySelector("button, input")?.focus({ preventScroll: true, focusVisible: false });
}

export async function closeSheet() {
  if (sheet.hidden || sheet.closing) return;
  sheet.closing = true;
  animate(scrim, [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" });
  const slide = animate(sheet, [{ transform: "none" }, { transform: "translateY(100%)" }], { duration: 300, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
  await slide.finished;
  sheet.hidden = scrim.hidden = true;
  for (const el of [sheet, scrim]) el.getAnimations().forEach((a) => a.cancel());
  sheet.closing = false;
  screens.inert = false;
  opener?.focus?.({ preventScroll: true, focusVisible: false });
}

let hideTimer;
export function toast(text) {
  toastEl.textContent = text;
  toastEl.classList.add("show");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}
