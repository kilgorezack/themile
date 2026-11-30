import type { Metadata } from "next";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { getWater } from "@/lib/water";
import { FLOW_BANDS, flowBand, MILE, USGS_INFLOW_SITE } from "@/lib/config";
import { ContentPage, relatedExcept } from "@/components/content/ContentPage";
import { JsonLd, aboutMilePage } from "@/lib/structuredData";

export const revalidate = 1800;

const DESCRIPTION =
  "Miracle Mile flows today: the Kortes Dam release into the North Platte River in cfs, the last 30 days, Seminoe and Pathfinder reservoir levels, and what each flow means for wading.";

export const metadata: Metadata = pageMetadata({
  title: "Miracle Mile flows today: Kortes Dam release",
  absoluteTitle: "Miracle Mile flows today: Kortes Dam release (cfs) — The Mile",
  description: DESCRIPTION,
  path: "/flows",
});

const fmtDate = (ymd: string, opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) =>
  new Date(`${ymd}T12:00:00-07:00`).toLocaleDateString("en-US", { ...opts, timeZone: MILE.timezone });
const cfs = (n: number) => `${Math.round(n).toLocaleString("en-US")} cfs`;
const pct = (n: number | null) => (n == null ? "—" : `${Math.round(n)}% full`);
const af = (n: number | null) => (n == null ? "—" : `${Math.round(n).toLocaleString("en-US")} acre-feet`);

export default async function Page() {
  const w = await getWater();
  const series = w.release;
  const last = series.at(-1) ?? null;
  const weekAgo = series.length > 7 ? series.at(-8)! : null;
  const band = flowBand(last?.value);
  const recent = series.slice(-30);
  const max = Math.max(1, ...recent.map((d) => d.value));
  const window120 = series.length ? { lo: Math.min(...series.map((d) => d.value)), hi: Math.max(...series.map((d) => d.value)) } : null;
  const change = last && weekAgo ? last.value - weekAgo.value : null;
  const inflow = w.inflow.at(-1)?.cfs ?? null;

  const summary = last
    ? `Kortes Dam is releasing ${cfs(last.value)} into the Miracle Mile (daily mean for ${fmtDate(last.date, { weekday: "long", month: "long", day: "numeric" })}).` +
      (band ? ` That reads as ${band.label.toLowerCase()}. ${band.note}` : "") +
      (change != null ? ` ${Math.abs(change) < 25 ? "Flows are steady over the past week." : change > 0 ? `Up ${cfs(change)} from a week ago.` : `Down ${cfs(-change)} from a week ago.`}` : "")
    : "Reclamation's release data isn't available right now. Check back shortly.";

  return (
    <ContentPage
      kicker="Flows · Kortes Dam release"
      title={
        <>
          Miracle Mile <em>flows</em> today
        </>
      }
      lede={<p>{summary}</p>}
      updated={last ? `Reclamation data through ${fmtDate(last.date, { month: "long", day: "numeric", year: "numeric" })}` : undefined}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Flows", path: "/flows" },
      ]}
      related={relatedExcept("flows")}
    >
      <JsonLd
        data={aboutMilePage("/flows", "Miracle Mile flows today", DESCRIPTION, {
          mainEntity: {
            "@type": "Dataset",
            name: "Kortes Dam daily release (North Platte River, Miracle Mile)",
            description: "Daily mean release from Kortes Dam in cubic feet per second, which sets the flow through the Miracle Mile.",
            url: `${SITE_URL}/flows`,
            isBasedOn: "https://www.usbr.gov/gp/hydromet/",
            creator: { "@type": "GovernmentOrganization", name: "U.S. Bureau of Reclamation" },
            variableMeasured: "Discharge (cfs)",
            temporalCoverage: series.length ? `${series[0].date}/${series.at(-1)!.date}` : undefined,
            spatialCoverage: { "@type": "Place", name: "Kortes Dam, North Platte River, Wyoming", geo: { "@type": "GeoCoordinates", latitude: MILE.lat, longitude: MILE.lon } },
          },
        })}
      />

      {last && (
        <section id="today">
          <h2>Right now</h2>
          <dl className="guide__facts">
            <div>
              <dt>Kortes release</dt>
              <dd>{cfs(last.value)}</dd>
            </div>
            <div>
              <dt>Reads as</dt>
              <dd>{band?.label ?? "—"}</dd>
            </div>
            <div>
              <dt>Week change</dt>
              <dd>{change == null ? "—" : `${change >= 0 ? "+" : "−"}${cfs(Math.abs(change))}`}</dd>
            </div>
            <div>
              <dt>Inflow above Seminoe</dt>
              <dd>{inflow == null ? "—" : cfs(inflow)}</dd>
            </div>
          </dl>
        </section>
      )}

      {recent.length > 1 && (
        <section id="last-30-days">
          <h2>The last 30 days</h2>
          <svg className="guide__bars" viewBox={`0 0 ${recent.length * 10} 100`} preserveAspectRatio="none" role="img" aria-label={`Kortes release over the last ${recent.length} days, from ${cfs(recent[0].value)} to ${cfs(last!.value)}`}>
            {recent.map((d, i) => {
              const h = Math.max(2, (d.value / max) * 96);
              return <rect key={d.date} x={i * 10 + 1.5} y={100 - h} width={7} height={h} rx={1.5} />;
            })}
          </svg>
          <div className="compare guide__scroll">
            <table>
              <caption className="sr-only">Kortes Dam daily mean release, most recent first</caption>
              <thead>
                <tr>
                  <th scope="col">Date</th>
                  <th scope="col">Release</th>
                  <th scope="col">Reads as</th>
                </tr>
              </thead>
              <tbody>
                {recent
                  .slice(-14)
                  .reverse()
                  .map((d) => (
                    <tr key={d.date}>
                      <th scope="row">{fmtDate(d.date, { weekday: "short", month: "short", day: "numeric" })}</th>
                      <td>{cfs(d.value)}</td>
                      <td>{flowBand(d.value)?.label ?? "—"}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          {window120 && (
            <p className="hsub">
              Over the last {series.length} days, releases ranged from {cfs(window120.lo)} to {cfs(window120.hi)}.
            </p>
          )}
        </section>
      )}

      <section id="what-flows-mean">
        <h2>What the flows mean</h2>
        <p>
          The Miracle Mile is a tailwater: its flow is whatever the Bureau of Reclamation lets out of Kortes Dam, so it can change overnight. These
          are local rules of thumb for wading and fishing, not safety guarantees.
        </p>
        <div className="compare guide__scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Release</th>
                <th scope="col">Reads as</th>
                <th scope="col">What to expect</th>
              </tr>
            </thead>
            <tbody>
              {FLOW_BANDS.map((b, i) => {
                const lo = i === 0 ? 0 : FLOW_BANDS[i - 1].max;
                return (
                  <tr key={b.label} className={band?.index === i ? "is-now" : undefined}>
                    <th scope="row">{b.max === Infinity ? `${lo.toLocaleString("en-US")}+ cfs` : `${lo.toLocaleString("en-US")}–${b.max.toLocaleString("en-US")} cfs`}</th>
                    <td>{b.label}</td>
                    <td>{b.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section id="reservoirs">
        <h2>Seminoe and Pathfinder reservoirs</h2>
        <p>
          Seminoe Reservoir sits above Kortes Dam and feeds the Mile. Pathfinder Reservoir sits below it, and its level decides where the river ends
          and the lake begins.
        </p>
        <dl className="guide__facts">
          <div>
            <dt>Seminoe</dt>
            <dd>{pct(w.seminoe.pctFull)}</dd>
            <dd className="hsub">{af(w.seminoe.storageAf)}</dd>
          </div>
          <div>
            <dt>Pathfinder</dt>
            <dd>{pct(w.pathfinder.pctFull)}</dd>
            <dd className="hsub">{af(w.pathfinder.storageAf)}</dd>
          </div>
        </dl>
      </section>

      <section id="sources">
        <h2>Where these numbers come from</h2>
        <p>
          Releases and reservoir storage are the U.S. Bureau of Reclamation&rsquo;s daily Hydromet data (Kortes, Seminoe and Pathfinder). Inflow is USGS
          gauge {USGS_INFLOW_SITE} on the North Platte above Seminoe Reservoir. Both are provisional and can be revised. For live wind, weather and
          an hour-by-hour hydrograph, see the <a href="/conditions">full Conditions report</a>.
        </p>
      </section>
    </ContentPage>
  );
}
