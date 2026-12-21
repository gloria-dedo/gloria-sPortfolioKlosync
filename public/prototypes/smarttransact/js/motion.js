// Smart animate: elements that exist on both screens travel from their old place to their new one.
//
//   data-box="key"   a coloured surface (header, card, sheet, button). Its position, size, corner radius and
//                    colour all morph, so a button can grow into a whole screen.
//   data-move="key"  content such as an amount, an avatar or the logo. It moves and scales into place.
//
// Everything runs on the Web Animations API and ends on the element's natural style.

export const EASE = "cubic-bezier(.32,.72,0,1)";
const OUT = "cubic-bezier(.2,.8,.2,1)";
const MOVE = 680;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export function animate(el, frames, options = {}) {
  const settings = { duration: 420, easing: OUT, fill: "backwards", ...options };
  if (reduced.matches) Object.assign(settings, { duration: 1, delay: 0 });
  return el.animate(frames, settings);
}

const app = document.getElementById("app");
const over = document.getElementById("over");

/** An element's place inside the app, undoing the scale of the device frame. */
function place(el) {
  const frame = app.getBoundingClientRect();
  const scale = frame.width / app.offsetWidth;
  const r = el.getBoundingClientRect();
  return { x: (r.left - frame.left) / scale, y: (r.top - frame.top) / scale, w: r.width / scale, h: r.height / scale };
}

const collect = (root, name) =>
  new Map([...root.querySelectorAll(`[data-${name}]`)].filter((el) => el.offsetWidth || el.getBoundingClientRect().width).map((el) => [el.dataset[name], el]));

const surface = (el, at) => {
  const { backgroundColor, borderRadius } = getComputedStyle(el);
  return { left: `${at.x}px`, top: `${at.y}px`, width: `${at.w}px`, height: `${at.h}px`, backgroundColor, borderRadius };
};

function ghostBox(layer, el, from, to) {
  const ghost = document.createElement("div");
  ghost.className = "ghost-box";
  ghost.innerHTML = el.innerHTML;
  layer.append(ghost);
  Object.assign(ghost.style, to);
  return animate(ghost, [from, to], { duration: MOVE, easing: EASE });
}

/** Copy content for the overlay, carrying the type styles it would otherwise lose outside its parent. */
function copy(el, width) {
  const ghost = el.cloneNode(true);
  const style = getComputedStyle(el);
  for (const name of ["color", "fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "fontVariantNumeric"]) ghost.style[name] = style[name];
  ghost.style.width = `${width}px`;
  ghost.classList.add("ghost-move");
  return ghost;
}

function ghostMove(layer, el, from, to, { fade }) {
  const ghost = copy(el, to.w);
  ghost.style.height = `${to.h}px`;
  layer.append(ghost);
  const begin = `translate(${from.x}px, ${from.y}px) scale(${from.h / to.h})`;
  const end = `translate(${to.x}px, ${to.y}px)`;
  ghost.style.transform = end;
  animate(ghost, [{ transform: begin }, { transform: end }], { duration: MOVE, easing: EASE });
  if (fade) animate(ghost, [{ opacity: 0 }, { opacity: 1 }], { duration: MOVE * 0.45, easing: "linear" });
}

/** Fade the old copy out while it travels, when its content or colour changes on the way. */
function ghostLeave(layer, el, from, to) {
  const ghost = copy(el, from.w);
  ghost.style.opacity = 0;
  layer.append(ghost);
  const scale = to.h / from.h;
  animate(ghost, [
    { transform: `translate(${from.x}px, ${from.y}px)`, opacity: 1 },
    { transform: `translate(${to.x}px, ${to.y}px) scale(${scale})`, opacity: 0 },
  ], { duration: MOVE, easing: EASE });
}

/** Run the transition between two mounted screens. Resolves when the new screen is at rest. */
export async function transition(from, to, { back = false } = {}) {
  const under = document.createElement("div");
  under.className = "under";
  from.before(under);
  app.classList.add("moving");

  const [oldBoxes, newBoxes] = [collect(from, "box"), collect(to, "box")];
  const [oldMoves, newMoves] = [collect(from, "move"), collect(to, "move")];
  const hidden = [];
  const hide = (el) => { el.style.visibility = "hidden"; hidden.push(el); };
  const whole = { x: 0, y: 0, w: app.offsetWidth, h: app.offsetHeight };

  const grown = new Set([...newBoxes.values()].map((el) => el.dataset.grow));
  const oldPaper = oldBoxes.get("paper");
  const pageWasWhite = oldPaper && place(oldPaper).h >= whole.h;
  // From a white screen to one with a maroon top: the page slides down and uncovers it.
  const opening = newBoxes.has("ox") && newBoxes.has("paper") && !oldBoxes.has("ox");
  const leaving = [...oldBoxes].filter(([key]) => !newBoxes.has(key) && !grown.has(key));
  // A maroon screen stays put while the white page slides over it; other leftover surfaces fade out.
  const covered = ([key]) => key === "ox" && newBoxes.has("paper") && !pageWasWhite;
  for (const [, el] of leaving.filter(covered)) {
    const at = surface(el, place(el));
    ghostBox(under, el, at, at);
  }
  // Background blocks with no match go under the new surfaces, or fade in with them.
  for (const [key, el] of oldMoves) {
    if (el.dataset.layer !== "under" || newMoves.has(key)) continue;
    const at = place(el);
    ghostMove(under, el, at, at, {});
    hide(el);
  }
  for (const [key, el] of newMoves) {
    if (el.dataset.layer === "under" && !oldMoves.has(key)) animate(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: MOVE * 0.5 });
  }
  // With two cards, the one behind goes in just before the front one, so it stays behind.
  const ordered = [...newBoxes];
  const rear = ordered.findIndex(([key]) => key === "rear");
  const front = ordered.findIndex(([key]) => key === "ox");
  if (rear > front && front >= 0) ordered.splice(front, 0, ...ordered.splice(rear, 1));
  for (const [key, el] of ordered) {
    const at = place(el);
    const end = surface(el, at);
    const source = (el.dataset.grow && oldBoxes.get(el.dataset.grow)) || oldBoxes.get(key);
    if (source) ghostBox(under, el, surface(source, place(source)), end);
    else if (key === "paper") ghostBox(under, el, surface(el, opening ? { ...at, y: 0, h: whole.h } : { ...at, y: whole.h }), end);
    else if (key === "ox" && opening) ghostBox(under, el, end, end); // waits under the page as it slides down
    else {
      const ghost = ghostBox(under, el, { ...end, top: `${at.y + 24}px` }, end).effect.target;
      animate(ghost, [{ opacity: 0 }, { opacity: 1 }], { delay: MOVE * 0.35 });
    }
  }
  for (const [key, el] of leaving.filter((entry) => !covered(entry))) {
    const at = surface(el, place(el));
    const ghost = ghostBox(under, el, at, at).effect.target;
    if (key === "paper") under.prepend(ghost); // the old page stays below what grows out of it
    animate(ghost, [{ opacity: 1 }, { opacity: 0 }], { duration: MOVE * 0.4, fill: "forwards" });
  }
  for (const [key, el] of newMoves) {
    const source = oldMoves.get(key);
    if (!source) continue;
    const layer = el.dataset.layer === "under" ? under : over;
    const [a, b] = [place(source), place(el)];
    const changes = source.textContent !== el.textContent || getComputedStyle(source).color !== getComputedStyle(el).color;
    if (changes) ghostLeave(layer, source, a, b);
    ghostMove(layer, el, a, b, { fade: changes });
  }
  for (const [key, el] of oldMoves) if (newMoves.has(key)) hide(el);
  for (const [key, el] of newMoves) if (oldMoves.has(key)) hide(el);
  for (const el of [...oldBoxes.values(), ...newBoxes.values()]) hide(el);

  const shift = back ? -20 : 20;
  animate(from.querySelector(".fg"), [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-shift}px)` }], { duration: 200, easing: "ease-out", fill: "forwards" });
  animate(to.querySelector(".fg"), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 170, easing: "linear" });
  enter(to, { back, delay: 200 });

  await new Promise((resolve) => setTimeout(resolve, reduced.matches ? 30 : MOVE + 20));
  app.classList.remove("moving");
  under.remove();
  over.replaceChildren();
  from.remove();
  for (const el of hidden) el.style.visibility = "";
}

/** Bring a screen's content in as a short cascade. */
export function enter(screen, { back = false, delay = 60 } = {}) {
  const items = [...screen.querySelectorAll("[data-in]")];
  const axis = back ? "translateY(-10px)" : "translateY(18px)";
  items.forEach((el, i) =>
    animate(el, [{ opacity: 0, transform: axis }, { opacity: 1, transform: "none" }], { duration: 520, delay: delay + i * 42 }));
}

/** Count a number up or down to its new value. */
export function count(el, from, to, format, duration = 760) {
  if (reduced.matches || from === to) { el.innerHTML = format(to); return; }
  const start = performance.now();
  const run = {};
  el.countRun = run;
  const tick = (now) => {
    if (el.countRun !== run) return;
    const t = Math.min((now - start) / duration, 1);
    el.innerHTML = format(t === 1 ? to : from + (to - from) * (1 - (1 - t) ** 4));
    if (t < 1) requestAnimationFrame(tick);
  };
  tick(start);
}

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reduced.matches ? 0 : ms));
