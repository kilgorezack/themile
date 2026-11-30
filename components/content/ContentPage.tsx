import type { ReactNode } from "react";
import { TopBar } from "../TopBar";
import { Footer } from "../Footer";
import { JsonLd, breadcrumbs } from "@/lib/structuredData";
import { GUIDES } from "@/lib/links";

export interface Crumb {
  name: string;
  path: string;
}

/** Shared layout for the public guide pages: breadcrumbs, a heading, a lede, the body, then related guides. */
export function ContentPage({
  kicker,
  title,
  lede,
  updated,
  crumbs,
  related,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lede: ReactNode;
  /** shown under the heading, e.g. "Updated Nov 30, 2026, 8:10 AM MT" */
  updated?: string;
  crumbs: Crumb[];
  related?: { href: string; title: string; text: string }[];
  children: ReactNode;
}) {
  const now = Date.now();
  return (
    <>
      <JsonLd data={breadcrumbs(crumbs)} />
      <TopBar active={null} now={now} />
      <main className="wrap guide">
        <nav className="guide__crumbs" aria-label="Breadcrumb">
          <ol>
            {crumbs.map((c, i) => (
              <li key={c.path}>{i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}</li>
            ))}
          </ol>
        </nav>
        <header className="guide__head">
          <div className="label">{kicker}</div>
          <h1>{title}</h1>
          <div className="guide__lede">{lede}</div>
          {updated && <p className="mono guide__updated">{updated}</p>}
        </header>
        <article className="guide__body">{children}</article>
        {related && related.length > 0 && (
          <aside className="guide__related" aria-labelledby="related-h">
            <h2 id="related-h">More on the Mile</h2>
            <div className="home-deeper">
              {related.map((r) => (
                <a key={r.href} href={r.href} className="hcard hcard--pad">
                  <span className="hdeep">{r.title} →</span>
                  <span className="hsub">{r.text}</span>
                </a>
              ))}
            </div>
          </aside>
        )}
      </main>
      <Footer source={null} fetchedAt={new Date(now).toISOString()} />
    </>
  );
}

export const relatedExcept = (key: keyof typeof GUIDES) => Object.entries(GUIDES).filter(([k]) => k !== key).map(([, v]) => v);
