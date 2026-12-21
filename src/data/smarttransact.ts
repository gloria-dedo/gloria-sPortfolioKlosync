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
    "SmartTransact is a mobile wallet that holds e-cedi, naira and dollars side by side. People can send money, swap currencies, pay bills and control their cards from one place, and they always see the rate, the fee and the balance they will be left with before they agree.",
  cardImage: img("smarttransact-hero-card"),
  cardBg: "bg-[#D9242F]",
  cardHover: "hover:bg-[#D9242F]",
  cardFill: true,
  bannerImage: img("smarttransact-hero"),
  caseStudy: {
    tagline: "One wallet for e-cedi, naira and dollars, so people can send, swap and spend without juggling apps or guessing at fees.",
    meta: [
      { label: "Role", value: "Product Design & Prototyping" },
      { label: "Industry", value: "Fintech" },
      { label: "Platform", value: "Mobile app" },
      { label: "Status", value: "Concept, sample data" },
    ],
    overview:
      "SmartTransact lets people in Ghana hold digital cedis next to naira and dollars, pay bills, send money and swap between currencies. The objective was a single wallet that makes everyday money simple: one balance that is easy to understand, transfers that take a few taps, and no cost that shows up after the fact.",
    cover: img("smarttransact-hero"),
    coverFill: true,
    frameBg: "bg-[#4D0000]",
    sections: [
      {
        title: "The Problem",
        body: "Someone who earns in cedis, buys in dollars and has family or suppliers in Nigeria often needs a different app for each. That makes everyday money harder than it should be.",
        highlights: [
          { label: "Scattered money", text: "Balances sit in separate places and separate currencies, so it is hard to know how much you have in total." },
          { label: "Unclear costs", text: "When a rate or a fee only appears at the end, you can't tell what a transfer or a swap will really cost." },
          { label: "Costly mistakes", text: "A wrong number or a lost card can mean lost money, and there is often no quick way to check or to stop it." },
        ],
      },
      {
        title: "The Solution",
        body: "SmartTransact puts e-cedi, naira and dollars in one wallet with one total. Sending, swapping, adding money, paying bills and managing cards all start from the same home screen, and every transfer and swap is spelled out before it is confirmed.",
        images: [
          {
            src: img("smarttransact-flow-poster"),
            alt: "Recording of SmartTransact: sign up, switch currency, send money, manage cards, view spending and swap",
            video: "/videos/smarttransact-flow.mp4",
            fill: true,
          },
        ],
      },
      {
        title: "The Benefits",
        body: "What people get from it, in numbers you can check in the app itself.",
        highlights: [
          { label: "3 in 1", text: "Three currencies in one wallet. One tap shows your whole balance in cedis, naira or dollars." },
          { label: "3 taps", text: "Send, continue, confirm. Once the amount is typed, money is on its way to a saved contact." },
          { label: "100% upfront", text: "Every transfer and every swap shows its fee before you confirm, and a swap shows its rate too." },
          { label: "1 tap", text: "Freeze a card the moment something looks wrong, and unfreeze it just as fast." },
        ],
      },
      {
        title: "One Total, Three Currencies",
        body: "The balance is the largest thing on the screen, and one tap restates it in cedis, naira or dollars while the figure counts to its new value. Send is the only red button in the header, because sending is what the app is built around.",
        images: [{ src: img("smarttransact-home"), alt: "Home screen showing the total balance in naira, cedis and dollars", fill: true }],
      },
      {
        title: "Sending Money",
        body: "Pick a person, type an amount, check it, confirm. The amount stays in view from the keypad to the receipt, and the review step shows the fee, the arrival time and the balance you will be left with before Face ID is asked for.",
        images: [{ src: img("smarttransact-send"), alt: "Four steps of sending money: choose a person, enter an amount, confirm with Face ID and the receipt", fill: true }],
      },
      {
        title: "How the Motion Works",
        body: "Movement shows people what their tap did. Each surface on one screen becomes a surface on the next, so it is always clear where you came from.",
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
            body: "Several currencies, bills, cards and transfers add up to a lot of interface. The app had to stay calm and minimal while making each amount, rate and fee impossible to misread.",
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
