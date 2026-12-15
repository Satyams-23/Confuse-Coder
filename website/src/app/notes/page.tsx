import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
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
        <p className="d-lead">Har reel ka cheat sheet: concept, code, dry run aur common galtiyan. Padho, print karo, ya GitHub pe dekho.</p>
        <NotesIndex notes={rows} />
      </main>
      <Footer />
    </>
  );
}
