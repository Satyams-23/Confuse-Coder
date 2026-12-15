import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { SiteSearch, type SearchItem } from "@/components/SiteSearch";
import { TOPICS } from "@/lib/interview";
import "../docs.css";
import "../home.css";

export const metadata: Metadata = {
  title: "Interview Questions · Confuse Coder",
  description: "Software engineering interview questions with short answers and real code output, topic by topic.",
};

const SEARCH: SearchItem[] = TOPICS.flatMap((t) => [
  { t: `${t.name} interview questions`, href: `/interview/${t.slug}`, k: "Topic" },
  ...t.questions.map((x, i) => ({ t: x.q, href: `/interview/${t.slug}#q${i + 1}`, k: t.name, x: x.level })),
  ...(t.concepts ?? []).flatMap((a) => a.items.map((c) => ({ t: c, href: `/interview/${t.slug}#concepts`, k: `${t.name} concept`, x: a.area }))),
]);

export default function InterviewPage() {
  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>Interview</span>
        </nav>
        <h1 className="d-h1">Interview Questions</h1>
        <p className="d-lead">Pick a topic. Read the question, answer it yourself, then tap to check.</p>
        <SiteSearch items={SEARCH} placeholder="Search: joins, closure, polymorphism…" label="Search interview questions" />
        <section className="d-group">
          <h2 className="d-group-h">Topics</h2>
          <ul className="d-list">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link className="d-row d-road" href={`/interview/${t.slug}`}>
                  <span>
                    <span className="d-row-title">{t.name}</span>
                    <span className="d-row-sub">{t.questions.length} questions, easy to hard</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
