import { img } from "./images";
import type { Project } from "./projects";

export const smarttransact: Project = {
  slug: "smarttransact",
  title: "SmartTransact",
  heading: "Smart\u200BTransact", // the zero-width space lets the title wrap in the narrow sidebar
  subtitle: "E-cedi wallet for sending, swapping and spending",
  tag: "Fintech",
  category: "UI/UX Design",
  date: "2026-12",
  description:
    "SmartTransact is a mobile wallet that holds e-cedi, naira and dollars side by side. I redesigned the app from the ground up, kept its maroon and white simplicity, and built a working prototype where every screen responds and every transition carries you to the next step.",
  cardImage: img("smarttransact-hero-card"),
  cardBg: "bg-[#D9242F]",
  cardHover: "hover:bg-[#D9242F]",
  cardFill: true,
  bannerImage: img("smarttransact-hero"),
  caseStudy: {
    tagline: "One wallet for e-cedi, naira and dollars, redesigned so that sending money feels quick and never uncertain.",
    meta: [
      { label: "Role", value: "Product Design & Prototyping" },
      { label: "Industry", value: "Fintech" },
      { label: "Platform", value: "Mobile app" },
      { label: "Status", value: "Concept, sample data" },
    ],
    overview:
      "SmartTransact lets people in Ghana hold digital cedis next to naira and dollars, pay bills, send money and swap between currencies. The first version had the right idea and a clean, two-colour look, but amounts were hard to compare and important buttons were hard to read. The objective was to keep that minimalism and give it the clarity, motion and polish people expect from an app that holds their money.",
    prototypeUrl: "/prototypes/smarttransact/index.html",
    cover: img("smarttransact-hero"),
    coverFill: true,
    frameBg: "bg-[#4D0000]",
    sections: [
      {
        title: "See It in Motion",
        body: "From opening an account to swapping naira, in under a minute. This is a recording of the working prototype, and you can use it yourself with the “View interactive prototype” button.",
        images: [
          {
            src: img("smarttransact-flow-poster"),
            alt: "Recording of the SmartTransact prototype: sign up, switch currency, send money, manage cards, view spending and swap",
            video: "/videos/smarttransact-flow.mp4",
            fill: true,
          },
        ],
      },
      {
        title: "From the First Version",
        body: "In the original home screen the naira total stayed on display while Cedi was selected, and dark red labels sat on a maroon header. The redesign keeps the layout people already know: balance on top, actions below it, then bills and transactions. What changed is the order of importance, the contrast and the accuracy of every number.",
        images: [{ src: img("smarttransact-before-after"), alt: "The original home screen beside the redesigned one", fill: true }],
      },
      {
        title: "One Total, Three Currencies",
        body: "The balance is the largest thing on the screen, and one tap restates it in cedis, naira or dollars while the figure counts to its new value. Send is the only red button in the header, because it is the most common reason to open the app.",
        images: [{ src: img("smarttransact-home"), alt: "Home screen showing the total balance in naira, cedis and dollars", fill: true }],
      },
      {
        title: "Sending Money",
        body: "Pick a person, type an amount, check it, confirm. The amount stays in view from the keypad to the receipt, and the review step shows the fee, the arrival time and the balance you will be left with before Face ID is asked for.",
        images: [{ src: img("smarttransact-send"), alt: "Four steps of sending money: choose a person, enter an amount, confirm with Face ID and the receipt", fill: true }],
      },
      {
        title: "How the Motion Works",
        body: "Nothing simply appears. Each surface on one screen becomes a surface on the next, so you always know where you came from and what your tap did.",
        highlights: [
          { label: "Grow", text: "The confirm button closes to a circle, scans your face, then opens out to become the success screen." },
          { label: "Carry", text: "The amount and the person travel from the keypad to the review and on to the receipt without leaving the screen." },
          { label: "Reshape", text: "The maroon header folds into a bank card on the Cards screen and into your profile in Settings." },
        ],
      },
      {
        title: "Cards",
        body: "Tap the card to flip it and see its details, tap the one behind to bring it forward, or freeze it at once if something looks wrong. Spending this month sits directly under the card it belongs to.",
        images: [{ src: img("smarttransact-cards"), alt: "SmartTransact bank cards beside the Cards screen", fill: true }],
      },
      {
        title: "Spending & Activity",
        body: "The bars of the chart borrow the slant of the logo. Choose a month and the total and the categories below it move to match. Transactions can be searched and filtered by money in or money out.",
        images: [{ src: img("smarttransact-stats"), alt: "Transactions and monthly spending screens", fill: true }],
      },
      {
        title: "Swap & Add Money",
        body: "A swap shows the rate, the fee and the exact amount you will receive before you agree to it. Money can be added by bank transfer, mobile money, debit card or cash at an agent.",
        images: [{ src: img("smarttransact-swap"), alt: "Swapping currency and adding money, each with its confirmation", fill: true }],
      },
      {
        title: "Getting Started",
        body: "Three short screens take a new customer from the welcome to an open wallet, with the choice to add money first or look around.",
        images: [{ src: img("smarttransact-start"), alt: "Onboarding, sign up and welcome screens", fill: true }],
      },
      {
        columns: [
          {
            title: "The Challenge",
            body: "Several currencies, bills, cards and transfers add up to a lot of interface. The app had to stay as quiet as the original while making each amount, rate and fee impossible to misread.",
          },
          {
            title: "Design Strategy",
            body: "Two slanted blocks from the logo shape everything, from card artwork to chart bars. Red is saved for the main action, maroon for money you hold and green for money coming in.",
          },
        ],
        images: [
          { src: img("smarttransact-system"), alt: "SmartTransact logo, typefaces and colours", fill: true },
          { src: img("smarttransact-screens"), alt: "All the SmartTransact screens laid out side by side", fill: true },
        ],
      },
    ],
  },
  listed: true,
};
