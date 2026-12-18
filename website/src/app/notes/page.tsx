import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { NotesIndex, type NoteRow } from "@/components/NotesIndex";
import { ACCOUNT_SEG, getNotes, noteHref } from "@/lib/content";
import { cleanTitle, groupOf, isListed, rowLabel, topicOf } from "@/lib/topics";
import "../docs.css";

export const metadata: Metadata = {
  title: "Learn · Confuse Coder",
  description: "Har reel ke notes: concept, code, dry run aur common galtiyan. AI/ML, backend, DSA aur career, Hinglish mein.",
};

export default function NotesPage() {
  const rows: NoteRow[] = getNotes().filter(isListed).map((n) => ({
    href: noteHref(n),
    account: ACCOUNT_SEG[n.account],
    topic: topicOf(n),
    ep: rowLabel(n),
    title: cleanTitle(n.title),
    excerpt: n.excerpt,
    titleEn: n.en && cleanTitle(n.en.title),
    excerptEn: n.en?.excerpt,
    group: groupOf(n) ?? "",
    keyword: n.keyword,
  }));

  return (
    <>
      <Nav />
      <main className="d-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>Learn</span>
        </nav>
        <h1 className="d-h1">Learn</h1>
        <p className="d-lead">
          <T
            hi="Har reel ka cheat sheet: concept, code, dry run aur common galtiyan. Padho, print karo, ya GitHub pe dekho."
            en="A cheat sheet for every reel: concept, code, dry run and common mistakes. Read it, print it or open it on GitHub."
          />
        </p>
        <p className="d-lang-note" data-l="en">
          Most notes are in Hinglish for now. English versions are on the way.
        </p>
        <NotesIndex notes={rows} />
      </main>
      <Footer />
    </>
  );
}
