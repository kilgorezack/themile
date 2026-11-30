import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MILE } from "@/lib/config";
import { MILE_GEO } from "@/lib/mileGeo";
import { ContentPage, relatedExcept } from "@/components/content/ContentPage";
import { JsonLd, aboutMilePage, MILE_PLACE } from "@/lib/structuredData";
import { APP_STORE_URL } from "@/lib/links";

/*
 * Evergreen guide. Directions, facilities and fish notes are general and
 * should be checked by someone who fishes the Mile; regulations are linked,
 * never restated, because they change.
 */

const DESCRIPTION =
  "A guide to fishing the Miracle Mile of the North Platte River in Wyoming: where it is, how to get there, the trout, the seasons, how flows and wind shape the day, and wading safely.";

export const metadata: Metadata = pageMetadata({
  title: "Fishing the Miracle Mile: a guide",
  absoluteTitle: "Fishing the Miracle Mile, Wyoming: a guide — The Mile",
  description: DESCRIPTION,
  path: "/guide",
});

const REGS = "https://wgfd.wyo.gov/fishing-boating";

const FAQ = [
  {
    q: "Where is the Miracle Mile?",
    a: `On the North Platte River in ${MILE.county}, between Kortes Dam and Pathfinder Reservoir, at about ${MILE.elevationFt.toLocaleString("en-US")} feet. The nearest towns are Sinclair and Rawlins, off Interstate 80.`,
  },
  {
    q: "How long is the Miracle Mile?",
    a: `Despite the name, it's about ${Math.round(MILE_GEO.mileMiles)} river miles when Pathfinder Reservoir is full, and longer when the reservoir is low.`,
  },
  {
    q: "What fish are in the Miracle Mile?",
    a: "Rainbow and brown trout, with some cutthroat. Big fish run up from Pathfinder Reservoir to spawn: rainbows in spring and browns in fall.",
  },
  {
    q: "When is the best time to fish the Miracle Mile?",
    a: "It fishes all year. Spring and fall bring the spawning runs and blue-winged olives, summer brings the most hatches, and winter is midges and scuds on calm days. Wind decides more days than anything else.",
  },
  {
    q: "What's a good flow for wading the Miracle Mile?",
    a: "Roughly 300 to 800 cfs is comfortable wading with most runs fishable. Above about 1,500 cfs crossing gets dangerous and fishing moves to the banks. Check today's Kortes release before you go.",
  },
  {
    q: "Do I need a fishing license?",
    a: "Yes, a Wyoming fishing license, and the Mile has its own rules. Check the current Wyoming Game and Fish regulations before you fish.",
  },
];

export default function Page() {
  return (
    <ContentPage
      kicker="Guide · North Platte River, Wyoming"
      title={
        <>
          Fishing the <em>Miracle Mile</em>
        </>
      }
      lede={
        <p>
          The Miracle Mile is the North Platte River&rsquo;s tailwater between Kortes Dam and Pathfinder Reservoir in central Wyoming: cold,
          rich, dam-fed water with big rainbows and browns, open sage country and a lot of wind. This is the short version of what to know
          before you drive out.
        </p>
      }
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Miracle Mile guide", path: "/guide" },
      ]}
      related={relatedExcept("guide")}
    >
      <JsonLd
        data={aboutMilePage("/guide", "Fishing the Miracle Mile: a guide", DESCRIPTION, {
          "@type": ["WebPage", "Article"],
          headline: "Fishing the Miracle Mile, Wyoming: a guide",
          about: MILE_PLACE,
          mainEntity: {
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        })}
      />

      <section id="where">
        <h2>Where it is</h2>
        <p>
          The Mile runs from the base of Kortes Dam downstream to where the river meets Pathfinder Reservoir, in {MILE.county}. Despite the name,
          it&rsquo;s about {Math.round(MILE_GEO.mileMiles)} river miles at full pool, and more when Pathfinder is drawn down and the river runs
          further before reaching the lake. It sits at about {MILE.elevationFt.toLocaleString("en-US")} feet.
        </p>
      </section>

      <section id="getting-there">
        <h2>Getting there</h2>
        <p>
          Most anglers come from Interstate 80 at Sinclair, east of Rawlins, and head north on the county road toward Seminoe and Kortes. Plan on
          about an hour of driving, much of it on gravel, and fuel up in Sinclair or Rawlins: there are no services at the river. Roads can be
          rough after rain or snow, and cell signal along the river is patchy, which is why this site has a{" "}
          <a href="/lite">low-data page</a>.
        </p>
      </section>

      <section id="the-fish">
        <h2>The fish</h2>
        <p>
          Rainbow and brown trout are the main event, with some cutthroat. Because Kortes releases cold, fertile water from deep in the reservoir,
          the Mile grows trout quickly on a diet of scuds, sowbugs and midges. Its reputation comes from the spawning runs out of Pathfinder
          Reservoir: rainbows in spring and browns in fall, when fish far bigger than the river&rsquo;s residents move up into the Mile.
        </p>
      </section>

      <section id="seasons">
        <h2>Season by season</h2>
        <h3>Spring (March to May)</h3>
        <p>The rainbow run peaks in March and April. Blue-winged olives come off on cloudy afternoons; midges and scuds fill the rest of the day.</p>
        <h3>Summer (June to August)</h3>
        <p>The most variety: pale morning duns, caddis and yellow sallies in early summer, then tricos in the mornings and hoppers along the banks in August.</p>
        <h3>Fall (September to November)</h3>
        <p>Browns run up from Pathfinder, peaking in October and November. Olives return, and streamers and leeches move big fish.</p>
        <h3>Winter (December to February)</h3>
        <p>Midges, scuds and small nymphs on the calmer days. Fewer people, cold hands, and the occasional surprisingly good afternoon.</p>
        <p>
          The <a href="/hatches">hatch chart</a> has the full month-by-month calendar with flies.
        </p>
      </section>

      <section id="flows">
        <h2>Flows</h2>
        <p>
          The Mile&rsquo;s flow is the Kortes Dam release, set by the Bureau of Reclamation, and it can change overnight. Roughly 300 to 800 cfs is
          comfortable wading with most runs fishable. Above about 1,500 cfs, crossing is out and fish push to the softer edges; above 3,000 cfs it&rsquo;s
          mostly bank fishing. <a href="/flows">Today&rsquo;s flows</a> show the current release and what it means.
        </p>
      </section>

      <section id="wind">
        <h2>Wind</h2>
        <p>
          Wind decides more days on the Mile than flows or bugs. A calm morning is a gift; afternoons often blow hard out of the west. Shorten your
          leader, fish heavier nymph rigs under an indicator, and put the wind at your back. The <a href="/report">fishing report</a> picks the
          calmest window of the day from the forecast.
        </p>
      </section>

      <section id="safety">
        <h2>Wading and safety</h2>
        <ul>
          <li>Check the release before you go, and watch the water: if it rises while you&rsquo;re across, get back early.</li>
          <li>The water is cold all year. Wear a wading belt, and consider a staff.</li>
          <li>Thunderstorms build fast over open country. Leave the water at the first thunder.</li>
          <li>Bring water, food and warm layers. Help is a long way off.</li>
        </ul>
      </section>

      <section id="regulations">
        <h2>Licenses and regulations</h2>
        <p>
          You need a Wyoming fishing license, and the Mile has its own rules that change from time to time. Read the current{" "}
          <a href={REGS} rel="noreferrer">
            Wyoming Game and Fish regulations
          </a>{" "}
          before you fish.
        </p>
      </section>

      <section id="questions">
        <h2>Questions</h2>
        {FAQ.map((f) => (
          <div key={f.q} className="guide__month">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <section id="before-you-go">
        <h2>Before you go</h2>
        <p>
          Check <a href="/">today&rsquo;s read</a> for wind and flows, and get alerts for flow changes, calm windows and lightning in the{" "}
          <a href={APP_STORE_URL} rel="noreferrer">
            Milecast iPhone app
          </a>
          .
        </p>
      </section>
    </ContentPage>
  );
}
