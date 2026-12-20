import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { marked } from "marked";
import { T } from "@/components/T";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { DownloadIcon, GithubIcon, PlayIcon } from "@/components/Icons";
import { CopyPrompt } from "@/components/CopyPrompt";
import { PrintButton } from "@/components/PrintButton";
import { ACCOUNT_SEG, epLabel, getNote, getNotes, noteGithub, noteHref } from "@/lib/content";
import { cleanTitle, groupOf, LEARN_PAGES, TOPIC_NAME, topicOf } from "@/lib/topics";
import { videoLinks } from "@/lib/links";
import { VIZ_COMPONENTS } from "@/components/viz";
import { vizForNote } from "@/lib/viz/registry";
import "../../../docs.css";
import "../../../visualize/viz.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ account: ACCOUNT_SEG[n.account], slug: n.slug }));
}

type Params = { params: Promise<{ account: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { account, slug } = await params;
  const note = getNote(account, slug);
  if (!note) return {};
  return { title: `${note.title} · Confuse Coder notes`, description: note.excerpt };
}

export default async function NotePage({ params }: Params) {
  const { account, slug } = await params;
  const note = getNote(account, slug);
  if (!note) notFound();
  if (note.series === "roadmaps") redirect(noteHref(note)); // roadmaps live on /roadmaps/<slug>

  // Notes files are our own markdown, so rendering their HTML is safe.
  // A ```prompt box wraps on phones and gets a Copy button.
  const render = (md: string) =>
    (marked.parse(md, { async: false, gfm: true }) as string).replace(
      /<pre><code class="language-prompt">[\s\S]*?<\/pre>/g,
      (box) => `<div class="d-prompt"><button type="button" data-copy aria-live="polite">Copy prompt</button>${box}</div>`,
    );
  // A live visualizer goes at the "<!-- viz -->" marker in the notes file, else after the article.
  const viz = vizForNote(note.slug);
  const Viz = viz && VIZ_COMPONENTS[viz.slug];
  const split = (html: string) => (Viz ? html.split(/<!--\s*viz\s*-->/) : [html]) as [string, string?];
  const html = render(note.markdown);
  const [before, after] = split(html);
  const [beforeEn, afterEn] = note.markdownEn ? split(render(note.markdownEn)) : [null, undefined];
  // Each part in both languages when the English file exists; CSS shows the one picked in the menu.
  const Part = ({ hi, en }: { hi: string; en: string | null | undefined }) =>
    en == null ? (
      <article className="d-md" dangerouslySetInnerHTML={{ __html: hi }} />
    ) : (
      <>
        <article className="d-md" data-l="hi" dangerouslySetInnerHTML={{ __html: hi }} />
        <article className="d-md" data-l="en" lang="en" dangerouslySetInnerHTML={{ __html: en }} />
      </>
    );
  const links = videoLinks(note.account, note.slug);
  const isDev = note.account === "confuse_coder.dev";
  const handle = isDev ? "@confuse__coder.dev" : "@confuse__coder";
  const github = noteGithub(note);
  const topic = topicOf(note);

  const same = getNotes()
    .filter((n) => topic !== "news" && groupOf(n) === groupOf(note)) // news pages stand alone
    .sort((a, b) => a.ep - b.ep);
  const i = same.findIndex((n) => n.slug === note.slug);
  const prev = same[i - 1];
  const next = same[i + 1];

  return (
    <>
      <Nav />
      <main className="d-page d-narrow">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/notes">Learn</Link> /{" "}
          {LEARN_PAGES.some((p) => p.id === topic) && (
            <>
              <Link href={`/learn/${topic}`}>{TOPIC_NAME[topic]}</Link> /{" "}
            </>
          )}
          <span>{topic === "news" || !note.series && isDev ? cleanTitle(note.title) : epLabel(note)}</span>
        </nav>

        <div className="d-actions" style={{ marginTop: 0, marginBottom: 28 }}>
          {github && (
            <a className="d-btn" href={github} target="_blank" rel="noreferrer">
              <GithubIcon /> View on GitHub
            </a>
          )}
          <a className="d-btn" href={`/md/${account}/${note.slug}`} download>
            <DownloadIcon /> Download .md
          </a>
          <PrintButton />
        </div>

        {!note.markdownEn && (
          <p className="d-lang-note" data-l="en">
            This note is in Hinglish for now. An English version is on the way.
          </p>
        )}
        <Part hi={before} en={beforeEn} />
        {html.includes("data-copy") && <CopyPrompt />}
        {Viz && (
          <>
            <div className="v-intro">
              <b>
                <T hi="Khud chala ke dekho" en="Run it yourself" />
              </b>
              <Link href={`/visualize/${viz?.slug}`}>
                <T hi="Full page pe kholo" en="Open full page" /> →
              </Link>
            </div>
            <Viz note={note.slug} />
          </>
        )}
        {after !== undefined && <Part hi={after} en={afterEn} />}

        <section className="d-box">
          <h2>
            <T hi="Ye notes ek reel se hain" en="These notes come from a reel" />
          </h2>
          <p>
            {links.direct.youtube || links.direct.instagram ? (
              <T hi="Pehle video dekho, phir yahan se revise karo." en="Watch the video first, then revise from here." />
            ) : (
              <T hi={`Poori series ${handle} aur YouTube pe hai.`} en={`The full series is on ${handle} and YouTube.`} />
            )}
          </p>
          <div className="d-actions">
            <a className="d-btn primary" href={links.instagram} target="_blank" rel="noreferrer">
              <PlayIcon /> {links.direct.instagram ? "Watch on Instagram" : handle}
            </a>
            <a className="d-btn" href={links.youtube} target="_blank" rel="noreferrer">
              <PlayIcon /> {links.direct.youtube ? "Watch on YouTube" : "YouTube channel"}
            </a>
          </div>
        </section>

        <nav className="d-pager" aria-label="Other notes">
          {prev ? (
            <Link href={noteHref(prev)}>
              <small>← {epLabel(prev)}</small>
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={noteHref(next)} className="right">
              <small>{epLabel(next)} →</small>
              {next.title}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
      <Footer />
    </>
  );
}
