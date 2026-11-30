import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HATCHES, MONTHS, type Hatch } from "@/lib/hatches";
import { MILE } from "@/lib/config";
import { ContentPage, relatedExcept } from "@/components/content/ContentPage";
import { JsonLd, aboutMilePage } from "@/lib/structuredData";

export const revalidate = 86_400; // "this month" moves over once a day

const DESCRIPTION =
  "Miracle Mile hatch chart: midges, scuds, blue-winged olives, PMDs, caddis, tricos, hoppers and the spring rainbow and fall brown runs, month by month, with flies to match.";

export const metadata: Metadata = pageMetadata({
  title: "Miracle Mile hatch chart",
  description: DESCRIPTION,
  path: "/hatches",
});

const FULL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const LEVEL = ["", "Present", "Good", "Peak"];

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const lower = (h: Hatch) => h.name.toLowerCase();

// Bug names are all plural ("midges", "caddis"), so they always take "are".
function monthText(m: number) {
  const bugs = HATCHES.filter((h) => h.kind === "bug");
  const peak = bugs.filter((h) => h.months[m] === 3);
  const good = bugs.filter((h) => h.months[m] === 2);
  const runs = HATCHES.filter((h) => h.kind === "run" && h.months[m] >= 2);
  const parts: string[] = [];
  if (peak.length) parts.push(`${list(peak.map(lower))} are at their peak`);
  if (good.length) parts.push(`${list(good.map(lower))} are worth fishing`);
  let s = parts.length ? `${parts.join(", and ")}.` : "Bugs are scarce; fish small and slow.";
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (runs.length) s += ` ${runs.length > 1 ? "The runs are" : `The ${lower(runs[0])} is`} on: big fish move up from Pathfinder Reservoir.`;
  return s;
}

function flyList(m: number) {
  return HATCHES.filter((h) => h.months[m] >= 2)
    .sort((a, b) => b.months[m] - a.months[m])
    .slice(0, 4)
    .map((h) => h.flies.split(",")[0].trim().toLowerCase());
}

export default function Page() {
  const month = Number(new Date().toLocaleString("en-US", { month: "numeric", timeZone: MILE.timezone })) - 1;
  const faq = [
    {
      q: "What flies work on the Miracle Mile?",
      a: `Scuds and sowbugs work all year, and midges carry the winter. Right now (${FULL_MONTHS[month]}) start with ${list(flyList(month))}.`,
    },
    {
      q: "When is the best hatch on the Miracle Mile?",
      a: "Summer brings the most variety: pale morning duns and caddis in June and July, tricos and hoppers in August. Blue-winged olives come off in spring and fall, often best on cloudy days.",
    },
    {
      q: "When do the trout runs happen?",
      a: "Rainbows run up from Pathfinder Reservoir to spawn in spring, peaking in March and April. Browns run in fall, peaking in October and November.",
    },
  ];
  return (
    <ContentPage
      kicker="Hatch chart · North Platte River, Wyoming"
      title={
        <>
          Miracle Mile <em>hatch chart</em>
        </>
      }
      lede={
        <p>
          What the trout on the Miracle Mile are eating, month by month, and the flies to match. It&rsquo;s a tailwater, so bugs shift year to year
          with flows and water temperature. Treat this as a starting point.
        </p>
      }
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Hatch chart", path: "/hatches" },
      ]}
      related={relatedExcept("hatches")}
    >
      <JsonLd
        data={aboutMilePage("/hatches", "Miracle Mile hatch chart", DESCRIPTION, {
          mainEntity: {
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        })}
      />

      <section id="now">
        <h2>This month: {FULL_MONTHS[month]}</h2>
        <p>{monthText(month)}</p>
        <p>
          Flies to start with: <strong>{list(flyList(month))}</strong>.
        </p>
      </section>

      <section id="chart">
        <h2>Month by month</h2>
        <div className="compare guide__scroll">
          <table className="guide__hatch">
            <caption className="sr-only">Hatch intensity by month on the Miracle Mile: Present, Good or Peak</caption>
            <thead>
              <tr>
                <th scope="col">Hatch or run</th>
                {MONTHS.map((m, i) => (
                  <th key={m} scope="col" className={i === month ? "is-now" : undefined}>
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {HATCHES.map((h) => (
                <tr key={h.name}>
                  <th scope="row">
                    {h.name}
                    <span className="hsub">{h.flies}</span>
                  </th>
                  {h.months.map((v, i) => (
                    <td key={i} className={`lvl-${v}${i === month ? " is-now" : ""}`} title={LEVEL[v] || "None"}>
                      <span className="sr-only">{LEVEL[v] || "None"}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hsub guide__legend">
          <span className="lvl-1" /> Present <span className="lvl-2" /> Good <span className="lvl-3" /> Peak
        </p>
      </section>

      <section id="by-month">
        <h2>The Mile through the year</h2>
        {FULL_MONTHS.map((name, m) => (
          <div key={name} className="guide__month">
            <h3>{name}</h3>
            <p>
              {monthText(m)} Try {list(flyList(m))}.
            </p>
          </div>
        ))}
      </section>

      <section id="questions">
        <h2>Questions</h2>
        {faq.map((f) => (
          <div key={f.q} className="guide__month">
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
    </ContentPage>
  );
}
