import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getConditions } from "@/lib/weather";
import { getWater } from "@/lib/water";
import { flowBand, MILE } from "@/lib/config";
import { readTheDay } from "@/lib/verdict";
import { bestWindow } from "@/lib/bestWindow";
import { activePeriod, fmtTime, skyDay } from "@/lib/astro";
import { HATCHES } from "@/lib/hatches";
import { cardinal } from "@/lib/units";
import { ContentPage, relatedExcept } from "@/components/content/ContentPage";
import { JsonLd, aboutMilePage } from "@/lib/structuredData";
import { APP_STORE_URL } from "@/lib/links";

// Rebuilt from live data every 30 minutes.
export const revalidate = 1800;

const DESCRIPTION =
  "Today's Miracle Mile fishing report: whether it's worth the drive, wind, the Kortes Dam release, the best window to fish, the 3-day outlook and what flies to tie on. Updated through the day from live data.";

export const metadata: Metadata = pageMetadata({
  title: "Miracle Mile fishing report",
  absoluteTitle: "Miracle Mile fishing report for today — The Mile",
  description: DESCRIPTION,
  path: "/report",
});

const H = 3600_000;
const tz = MILE.timezone;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);
const r = (n: number | null | undefined) => (n == null ? null : Math.round(n));

export default async function Page() {
  const [c, w] = await Promise.all([getConditions(), getWater()]);
  const now = Date.now();
  const cur = c.current;
  const flow = w.release.at(-1) ?? null;
  const band = flowBand(flow?.value);
  const today = skyDay(new Date(now));
  const verdict = readTheDay(cur, flow?.value ?? null, c.hourly, Boolean(activePeriod(today, now)));
  let win = bestWindow(c.hourly, today, now);
  let winDay = "today";
  if (!win) {
    win = bestWindow(c.hourly, skyDay(new Date(today.midnight + 36 * H)), now);
    winDay = "tomorrow";
  }
  const month = Number(new Date(now).toLocaleString("en-US", { month: "numeric", timeZone: tz })) - 1;
  const bugs = HATCHES.filter((h) => h.kind === "bug" && h.months[month] >= 2).sort((a, b) => b.months[month] - a.months[month]).slice(0, 4);
  const run = HATCHES.find((h) => h.kind === "run" && h.months[month] >= 2);
  const dateLong = new Date(now).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: tz });
  const timeShort = new Date(now).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
  const outlook = c.daily.slice(0, 3);

  const wind =
    cur && cur.windMph != null
      ? `Wind is ${r(cur.windMph)} mph${cur.windDir != null ? ` from the ${cardinal(cur.windDir)}` : ""}${cur.gustMph != null ? `, gusting to ${r(cur.gustMph)}` : ""}.`
      : "";
  const air = cur && cur.tempF != null ? `It's ${r(cur.tempF)}°F at the station on the Mile.` : "";

  return (
    <ContentPage
      kicker={`Fishing report · ${dateLong}`}
      title={
        <>
          Miracle Mile fishing report: <em>{verdict.headline.toLowerCase()}</em>
        </>
      }
      lede={
        <p>
          {verdict.notes.join(" ")} {win && <>The best window {winDay} is {fmtTime(win.start)} to {fmtTime(win.end)}.</>}
        </p>
      }
      updated={`Updated ${timeShort} MT from the station on the Mile, Reclamation and the forecast`}
      crumbs={[
        { name: "Home", path: "/" },
        { name: "Fishing report", path: "/report" },
      ]}
      related={relatedExcept("report")}
    >
      <JsonLd
        data={aboutMilePage("/report", "Miracle Mile fishing report", DESCRIPTION, {
          "@type": ["WebPage", "Report"],
          dateModified: new Date(now).toISOString(),
          headline: `Miracle Mile fishing report for ${dateLong}`,
        })}
      />

      <section id="conditions">
        <h2>Conditions</h2>
        <p>
          {air} {wind}{" "}
          {flow ? (
            <>
              Kortes Dam is releasing <a href="/flows">{flow.value.toLocaleString("en-US")} cfs</a>
              {band ? <>, which reads as {band.label.toLowerCase()}. {band.note}</> : "."}
            </>
          ) : (
            "Release data isn't in yet today."
          )}
        </p>
        <dl className="guide__facts">
          <div>
            <dt>Wind</dt>
            <dd>{cur?.windMph != null ? `${r(cur.windMph)} mph` : "—"}</dd>
            {cur?.gustMph != null && <dd className="hsub">gusts {r(cur.gustMph)}</dd>}
          </div>
          <div>
            <dt>Air</dt>
            <dd>{cur?.tempF != null ? `${r(cur.tempF)}°F` : "—"}</dd>
          </div>
          <div>
            <dt>Flow</dt>
            <dd>{flow ? `${flow.value.toLocaleString("en-US")} cfs` : "—"}</dd>
            {band && <dd className="hsub">{band.label}</dd>}
          </div>
          <div>
            <dt>Best window</dt>
            <dd>{win ? `${fmtTime(win.start)}–${fmtTime(win.end)}` : "—"}</dd>
            {win && <dd className="hsub">{winDay}</dd>}
          </div>
        </dl>
      </section>

      <section id="flies">
        <h2>What to tie on</h2>
        <p>
          {bugs.length ? (
            <>
              This time of year the Mile&rsquo;s trout are on {list(bugs.map((b) => b.name.toLowerCase()))}. Start with{" "}
              {list(bugs.map((b) => b.flies.split(",")[0].trim().toLowerCase()))}.
              {run && <> The {run.name.toLowerCase()} is on, so big fish are moving up from Pathfinder: try {run.flies.toLowerCase()}.</>}
            </>
          ) : (
            "Scuds, sowbugs and midges are the safe bet."
          )}{" "}
          See the <a href="/hatches">hatch chart</a> for the whole year.
        </p>
      </section>

      {outlook.length > 0 && (
        <section id="outlook">
          <h2>The next three days</h2>
          <div className="compare guide__scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Day</th>
                  <th scope="col">Sky</th>
                  <th scope="col">High / low</th>
                  <th scope="col">Wind</th>
                  <th scope="col">Precip</th>
                </tr>
              </thead>
              <tbody>
                {outlook.map((d) => (
                  <tr key={d.t}>
                    <th scope="row">{new Date(d.t).toLocaleDateString("en-US", { weekday: "long", timeZone: tz })}</th>
                    <td>{d.conditions || "—"}</td>
                    <td>
                      {d.highF != null ? `${r(d.highF)}°` : "—"} / {d.lowF != null ? `${r(d.lowF)}°` : "—"}
                    </td>
                    <td>{d.windMph != null ? `${r(d.windMph)} mph` : "—"}</td>
                    <td>{d.precipChance != null ? `${r(d.precipChance)}%` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section id="light">
        <h2>Light</h2>
        <p>
          First light {fmtTime(today.sun.dawn)}, sunrise {fmtTime(today.sun.rise)}, sunset {fmtTime(today.sun.set)}, last light {fmtTime(today.sun.dusk)}.
          The moon is {today.moon.phaseName.toLowerCase()} ({Math.round(today.moon.illumination * 100)}% lit).
        </p>
      </section>

      <section id="more">
        <h2>More detail</h2>
        <p>
          This report is written automatically from live data. For wind hour by hour, the 7-day forecast, flow history and feeding windows, see the{" "}
          <a href="/conditions">full Conditions report</a> or get alerts in the{" "}
          <a href={APP_STORE_URL} rel="noreferrer">
            Milecast iPhone app
          </a>
          .
        </p>
      </section>
    </ContentPage>
  );
}
