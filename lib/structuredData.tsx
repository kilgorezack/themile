import { MILE } from "./config";
import { APP_STORE_URL, CONTACT_URL, ONE_PRICE } from "./links";
import { PRICING_FAQ } from "./pricingFaq";
import { SITE_URL } from "./seo";

/**
 * schema.org JSON-LD. Helps search engines and AI assistants understand who
 * runs the site, what the app is, what it costs and which place it covers.
 * Keep it in step with what the pages actually say.
 */
const ORG_ID = `${SITE_URL}/#org`;
const SITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#app`;
const PLACE_ID = `${SITE_URL}/#miracle-mile`;
const amount = (s: string) => s.replace(/[^0-9.]/g, "");

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Summit Labs",
  url: "https://www.summitlabs.one",
  email: "support@summitlabs.one",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: CONTACT_URL, email: "support@summitlabs.one" },
};

const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  name: "The Mile",
  alternateName: "Milecast",
  url: `${SITE_URL}/`,
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
  about: { "@id": PLACE_ID },
};

const place = {
  "@type": ["Place", "TouristAttraction"],
  "@id": PLACE_ID,
  name: MILE.name,
  alternateName: "Miracle Mile of the North Platte River",
  description:
    "A tailwater stretch of the North Platte River in Carbon County, Wyoming, between Kortes Dam and Pathfinder Reservoir, known for trout fishing.",
  geo: { "@type": "GeoCoordinates", latitude: MILE.lat, longitude: MILE.lon, elevation: `${MILE.elevationFt} ft` },
  address: { "@type": "PostalAddress", addressRegion: "WY", addressCountry: "US" },
  containedInPlace: { "@type": "AdministrativeArea", name: MILE.county },
};

const app = {
  "@type": "MobileApplication",
  "@id": APP_ID,
  name: "Milecast",
  operatingSystem: "iOS",
  applicationCategory: "SportsApplication",
  url: APP_STORE_URL,
  installUrl: APP_STORE_URL,
  publisher: { "@id": ORG_ID },
  description:
    "Fishing conditions for the Miracle Mile: live wind and weather, Kortes Dam releases, flows, forecast, solunar windows and hatches, with alerts.",
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
    { "@type": "Offer", name: "Milecast One, yearly", price: amount(ONE_PRICE.yearly.amount), priceCurrency: "USD", url: `${SITE_URL}/pricing` },
    { "@type": "Offer", name: "Milecast One, monthly", price: amount(ONE_PRICE.monthly.amount), priceCurrency: "USD", url: `${SITE_URL}/pricing` },
  ],
};

/** On every page: who runs the site and what it is. */
export const siteGraph = { "@context": "https://schema.org", "@graph": [organization, website] };

/** Home page: the place it covers and the app. */
export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    place,
    app,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#home`,
      url: `${SITE_URL}/`,
      name: "The Mile — Miracle Mile fishing conditions",
      isPartOf: { "@id": SITE_ID },
      about: { "@id": PLACE_ID },
    },
  ],
};

/** Pricing page: the plans and the questions. */
export const pricingGraph = {
  "@context": "https://schema.org",
  "@graph": [
    app,
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/pricing#faq`,
      url: `${SITE_URL}/pricing`,
      isPartOf: { "@id": SITE_ID },
      mainEntity: PRICING_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

/** Breadcrumb trail for a page, from Home down. */
export function breadcrumbs(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
  };
}

/** A page about the Miracle Mile, part of the site. */
export function aboutMilePage(path: string, name: string, description: string, extra: object = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#page`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": SITE_ID },
    about: { "@id": PLACE_ID },
    publisher: { "@id": ORG_ID },
    ...extra,
  };
}

export const MILE_PLACE = place;

/** Renders a JSON-LD script tag. `<` is escaped so the JSON can't close the tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
