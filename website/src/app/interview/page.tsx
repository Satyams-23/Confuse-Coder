import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { TOPICS } from "@/lib/interview";
import "../docs.css";

export const metadata: Metadata = {
  title: "Interview Questions · Confuse Coder",
  description: "Software engineering interview questions with short answers and real code output, topic by topic.",
};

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
