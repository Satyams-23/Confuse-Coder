import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { getTopic, TOPICS } from "@/lib/interview";
import "../../docs.css";
import "../interview.css";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TOPICS.map((t) => ({ topic: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTopic((await params).topic);
  if (!t) return {};
  return {
    title: `${t.questions.length} ${t.name} Interview Questions · Confuse Coder`,
    description: `${t.questions.length} ${t.name} interview questions with short answers and real code output, from easy to hard.`,
  };
}

export default async function TopicPage({ params }: Props) {
  const t = getTopic((await params).topic);
  if (!t) notFound();
  const all = t.questions.map((x, i) => ({ ...x, n: i + 1 }));
  const levels = [...new Set(all.map((x) => x.level))].map((name) => ({ name, items: all.filter((x) => x.level === name) }));

  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/interview">Interview</Link> / <span>{t.name}</span>
        </nav>
        <h1 className="d-h1">{t.name} Interview Questions</h1>
        <p className="d-lead">{all.length} questions, easy to hard. Answer it yourself first, then tap to check.</p>
        <nav className="iq-jump" aria-label="Difficulty">
          {levels.map((l) => (
            <a key={l.name} href={`#${l.name.toLowerCase()}`}>
              {l.name} <small>{l.items[0].n} to {l.items[l.items.length - 1].n}</small>
            </a>
          ))}
        </nav>
        {levels.map((l) => (
          <section key={l.name} id={l.name.toLowerCase()} className="d-group iq-level">
            <h2 className="d-group-h">{l.name}</h2>
            <div className="iq-list">
              {l.items.map((x) => (
                <details key={x.n} className="iq">
                  <summary>
                    <span className="iq-n">{x.n}</span>
                    <span>{x.q}</span>
                  </summary>
                  <div className="d-md iq-body">
                    {/* our own content file, limited to <code> and <strong> */}
                    <p dangerouslySetInnerHTML={{ __html: x.answer }} />
                    {x.code && <pre><code>{x.code}</code></pre>}
                    {x.output && (
                      <>
                        <p className="iq-out">Output ({t.lang})</p>
                        <pre><code>{x.output}</code></pre>
                      </>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
        <p className="iq-more"><Link href="/interview">All interview topics</Link></p>
      </main>
      <Footer />
    </>
  );
}
