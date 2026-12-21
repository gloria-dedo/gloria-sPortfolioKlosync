// What each control does. Names match the data-act attributes in the markup.
import { accountActions } from "./actions-account.js";
import { homeActions } from "./actions-home.js";
import { moneyActions } from "./actions-money.js";
import { find, go, refresh } from "./app.js";
import { icon } from "./icons.js";
import { toast } from "./overlay.js";
import { activityList } from "./screens-main.js";
import { sheetFind } from "./select.js";

function setLimit(id, value) {
  sheetFind(`#${id}-value`).textContent = `₵${Number(value).toLocaleString("en-US")}`;
  sheetFind(`#${id}`).style.setProperty("--fill", `${(value / sheetFind(`#${id}`).max) * 100}%`);
}

export const actions = {
  ...homeActions,
  ...accountActions,
  ...moneyActions,

  // Getting started
  peek(id) {
    const input = find(`#${id}`);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    input.nextElementSibling.innerHTML = icon(show ? "eye-off" : "eye", 20);
    input.nextElementSibling.setAttribute("aria-label", show ? "Hide password" : "Show password");
  },
  signup() {
    if (find("#password").value.length < 12) return toast("Use at least 12 characters");
    if (!find("#email").validity.valid || !find("#email").value) return toast("Check your email address");
    return go("ready");
  },
  faceSignIn() { go("home"); },
  signOut() { go("onboarding", { back: true }); },

  input(el) {
    if (el.id === "cardLimit" || el.id === "dailyLimit") setLimit(el.id, el.value);
    if (el.id === "search") refresh("#list", activityList(el.value));
    if (el.id === "password" && find("#rule")) find("#rule").classList.toggle("unmet", el.value.length < 12);
  },
};
