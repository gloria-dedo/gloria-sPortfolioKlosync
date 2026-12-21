// Getting started: splash, onboarding, sign up, sign in and account ready.
import { apple, google, icon } from "./icons.js";
import { blocks, box, button, cta, head, mark, ox, paper } from "./parts.js";
import { person } from "./state.js";

export const field = (id, label, value, type = "text") => `
  <div class="field" data-in>
    <label for="${id}">${label}</label>
    <span><input id="${id}" type="${type}" value="${value}" autocomplete="off">
    ${type === "password" ? `<button class="tap" type="button" data-act="peek:${id}" aria-label="Show password">${icon("eye", 20)}</button>` : ""}</span>
  </div>`;

const social = (act) => `
  <p class="or" data-in>or continue with</p>
  <div class="pair" data-in>
    <button class="btn line" data-act="${act}">${google}Google</button>
    <button class="btn line" data-act="${act}">${apple}Apple</button>
  </div>`;

export const splash = () => `
  ${box("ox", "inset:0;background:#4D0000")}
  <button class="fg splash" data-act="go:onboarding" aria-label="Start">
    ${mark(112)}
    <span class="wordmark" data-in>SmartTransact</span>
  </button>`;

export const onboarding = () => `
  ${box("ox", "inset:0;background:#4D0000")}
  ${blocks(-150, -70, 760, "#A5121C", "#6B0308", ['data-move="top" data-layer="under"', 'data-move="bottom" data-layer="under"'])}
  <div class="fg pad onboarding">
    <div class="float-card" data-in><div class="bank-card light">
      ${blocks(150, -30, 300, "#F3DEDD", "#F9EDEC")}
      <span class="card-top">${mark(26, false)}<span class="turn">${icon("wifi")}</span></span>
      <span class="card-end"><span><b>•••• 3221</b><small>Peter Amar</small></span><small>Exp 01/29</small></span>
    </div></div>
    <div class="sent-chip" data-in><span class="tile red">${icon("check", 20)}</span><span><b>₵250.00 sent</b><small>${person().name}</small></span></div>
    <h1 data-in>Your money, right at your fingertips</h1>
    <p class="lead" data-in>Hold e-cedi, naira and dollars. Send, swap and pay bills from one wallet.</p>
    <button class="btn" data-act="go:signup" data-in>${box("paper", "inset:0;border-radius:16px;background:#fff")}<span class="on-white">Create account</span></button>
    ${button("Sign in", "go:signin", "ghost")}
  </div>`;

export const signup = () => `
  ${paper}
  <form class="fg pad">
    ${head("", "onboarding")}
    <h1 class="h-big" data-in>Create your account</h1>
    ${field("name", "Full name", "Peter Amar")}
    ${field("email", "Email address", "peter@example.com", "email")}
    ${field("password", "Password", "longpassword", "password")}
    <p class="rule" id="rule" data-in>${icon("check", 16, 2.4)}At least 12 characters</p>
    ${cta("Create account", "signup")}
    ${social("go:ready")}
    <p class="legal" data-in>By creating an account you agree to our <button type="button" data-act="sheet:terms">Terms</button> and <button type="button" data-act="sheet:privacy">Privacy Policy</button>.</p>
  </form>`;

export const signin = () => `
  ${paper}
  <form class="fg pad">
    ${head("", "onboarding")}
    <h1 class="h-big" data-in>Welcome back</h1>
    ${field("email", "Email address", "peter@example.com", "email")}
    ${field("password", "Password", "longpassword", "password")}
    <button class="text-link end" type="button" data-act="sheet:forgot" data-in>Forgot password?</button>
    ${cta("Sign in", "go:home")}
    ${button("Use Face ID", "faceSignIn", "soft", icon("scan-face", 20))}
    ${social("go:home")}
    <p class="legal foot" data-in>New here? <button type="button" data-act="go:signup">Create an account</button></p>
  </form>`;

export const ready = () => `
  ${ox(undefined, 'data-grow="cta"')}
  <div class="fg pad bottom light-text">
    ${mark(72)}
    <h1 class="h-big" data-in>Welcome, Peter</h1>
    <p class="lead" data-in>Your wallet is open. Add money and you can start sending right away.</p>
    ${button("Add money", "go:add", "white")}
    ${button("Explore first", "go:home", "ghost")}
  </div>`;
