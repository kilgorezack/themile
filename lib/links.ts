/** Outside links used across the site. */
export const APP_STORE_ID = "6838152031";
export const APP_STORE_URL = `https://apps.apple.com/us/app/milecast/id${APP_STORE_ID}`;
export const CONTACT_URL = "https://www.summitlabs.one/contact.html";

/** Milecast One prices, shown on the home and pricing pages. */
export const ONE_PRICE = {
  monthly: { amount: "$4.99", per: "/month", note: "Billed monthly." },
  yearly: { amount: "$29.99", per: "/year", note: "About $2.50 a month, billed yearly." },
} as const;

/** The four guide pages, for "related" links and the footer. */
export const GUIDES = {
  report: { href: "/report", title: "Fishing report", text: "Today on the Miracle Mile in plain words: wind, flows, the best window and what to tie on." },
  flows: { href: "/flows", title: "Flows", text: "Today's Kortes Dam release, the last two weeks, and what each flow means for wading." },
  hatches: { href: "/hatches", title: "Hatch chart", text: "What's hatching on the Mile month by month, with the flies to match." },
  guide: { href: "/guide", title: "Miracle Mile guide", text: "Where it is, how to get there, the fish, the seasons and how to wade it." },
} as const;
