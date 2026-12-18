import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ListFilter } from "@/components/ListFilter";
import { Nav } from "@/components/Nav";
import { OutputGame } from "@/components/OutputGame";
import { T } from "@/components/T";
import { Playground } from "@/components/Playground";
import { Footer } from "@/components/Sections";
import { getNotes, noteHref, type Note } from "@/lib/content";
import { cleanTitle, groupOf, groupsIn, LEARN_PAGES, rowLabel, topicOf } from "@/lib/topics";
import { liveViz } from "@/lib/viz/registry";
import "../../docs.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEARN_PAGES.map((p) => ({ topic: p.id }));
}

type Params = { params: Promise<{ topic: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { topic } = await params;
  const page = LEARN_PAGES.find((p) => p.id === topic);
  return page ? { title: `${page.title} · Confuse Coder`, description: page.lead } : {};
}

function NoteList({ name, notes }: { name: string; notes: Note[] }) {
  return (
    <section className="d-group">
      <h2 className="d-group-h">
        {name} <span>{notes.length} {notes.length === 1 ? "note" : "notes"}</span>
      </h2>
      <ul className="d-list">
        {notes.map((n) => (
          <li key={n.slug}>
            <Link href={noteHref(n)} className="d-row">
              <span className="d-ep">{rowLabel(n)}</span>
              <span>
                <span className="d-row-title">{n.en ? <T hi={cleanTitle(n.title)} en={cleanTitle(n.en.title)} /> : cleanTitle(n.title)}</span>
                {n.excerpt && <span className="d-row-sub">{n.en ? <T hi={n.excerpt} en={n.en.excerpt} /> : n.excerpt}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function TopicPage({ params }: Params) {
  const { topic } = await params;
  const page = LEARN_PAGES.find((p) => p.id === topic);
  if (!page) notFound();
  const all = getNotes().filter((n) => topicOf(n) === page.id);
  const inOrder = [...all].sort((a, b) => a.ep - b.ep);
  const groups = groupsIn(all.map((n) => groupOf(n) ?? ""));

  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/notes">Learn</Link> / <span>{page.title}</span>
        </nav>
        <h1 className="d-h1">{page.title}</h1>
        <p className="d-lead">
          <T hi={page.lead} en={page.leadEn} />
        </p>
        <p className="d-lang-note" data-l="en">
          Notes are in Hinglish for now. English versions are on the way.
        </p>
        <ListFilter placeholder={page.search} />

        {page.id === "dsa" && (
          <div className="d-actions">
            <Link className="d-btn primary" href="/visualize">
              {liveViz().length} visualizers
            </Link>
            <a className="d-btn" href="#playground">
              Playground
            </a>
            <a className="d-btn" href="#game">
              <T hi="Output batao" en="Guess the output" />
            </a>
          </div>
        )}
        {groups.map((g) => (
          <NoteList key={g} name={g} notes={inOrder.filter((n) => groupOf(n) === g)} />
        ))}
        {page.id === "dsa" && (
          <>
            <Playground />
            <OutputGame bank="cc" />
          </>
        )}
        {page.id === "backend" && <OutputGame bank="dev" />}
      </main>
      <Footer />
    </>
  );
}
