// Small helpers shared by the action files.
export const select = (nodes, index) => nodes.forEach((el, i) => el.setAttribute("aria-pressed", i === index));
export const sheetFind = (selector) => document.querySelector(`#sheet ${selector}`);
