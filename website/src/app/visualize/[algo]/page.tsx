import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { VIZ_COMPONENTS } from "@/components/viz";
import { getNotes, noteHref } from "@/lib/content";
import { liveViz } from "@/lib/viz/registry";
import "../../docs.css";
import "../viz.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return liveViz().map((v) => ({ algo: v.slug }));
}

type Params = { params: Promise<{ algo: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { algo } = await params;
  const v = liveViz().find((x) => x.slug === algo);
  return v ? { title: `${v.title} visualizer · Confuse Coder`, description: v.blurb } : {};
}

export default async function VizPage({ params }: Params) {
  const { algo } = await params;
  const v = liveViz().find((x) => x.slug === algo);
  const Comp = VIZ_COMPONENTS[algo];
  if (!v || !Comp) notFound();
  const note = getNotes().find((n) => n.slug === v.notes[0]);

  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/visualize">Visualize</Link> / <span>{v.title}</span>
        </nav>
        <h1 className="d-h1">{v.title}</h1>
        <p className="d-lead">{v.blurb}</p>
        <Comp />
        {note && (
          <section className="d-box">
            <h2>Poora concept notes mein</h2>
            <p>Code, dry run, reel ka bug, complexity aur practice questions.</p>
            <div className="d-actions">
              <Link className="d-btn primary" href={noteHref(note)}>
                {note.title} notes padho
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
