import type { Metadata } from "next";
import Link from "next/link";
import { ListFilter } from "@/components/ListFilter";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { VIZ } from "@/lib/viz/registry";
import "../docs.css";

export const metadata: Metadata = {
  title: "Visualize DSA · Confuse Coder",
  description: "DSA algorithms ko step by step chala ke dekho: apna input do, code ki chalti line, queue/stack aur har variable live.",
};

export default function VisualizePage() {
  const groups = [...new Set(VIZ.map((v) => v.group))];
  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/learn/dsa">DSA</Link> / <span>Visualize</span>
        </nav>
        <h1 className="d-h1">Visualize DSA</h1>
        <p className="d-lead">
          Algorithm padho mat, chala ke dekho. Apna graph ya input do, step by step aage-peeche jao, aur dekho code ki kaunsi line chal rahi hai aur
          har variable mein kya hai.
        </p>
        <ListFilter placeholder="Search: BFS, queens, sort…" />
        {groups.map((g) => (
          <section className="d-group" key={g}>
            <h2 className="d-group-h">{g}</h2>
            <ul className="d-list">
              {VIZ.filter((v) => v.group === g).map((v) => (
                <li key={v.slug}>
                  {v.live ? (
                    <Link className="d-row d-road" href={`/visualize/${v.slug}`}>
                      <span>
                        <span className="d-row-title">{v.title}</span>
                        <span className="d-row-sub">{v.blurb}</span>
                      </span>
                      <span className="d-row-tag d-road-live">Live</span>
                    </Link>
                  ) : (
                    <div className="d-row d-road d-road-soon">
                      <span>
                        <span className="d-row-title">{v.title}</span>
                      </span>
                      <span className="d-row-tag">Coming soon</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
