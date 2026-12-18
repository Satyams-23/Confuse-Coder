import type { Metadata } from "next";
import Link from "next/link";
import { ListFilter } from "@/components/ListFilter";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { TOOLS } from "@/lib/tools";
import "../docs.css";

export const metadata: Metadata = {
  title: "Tools · Confuse Coder",
  description: "Confuse Coder ke banaye free apps aur tools.",
};

export default function ToolsPage() {
  return (
    <>
      <Nav />
      <main className="d-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>Tools</span>
        </nav>
        <h1 className="d-h1">Tools</h1>
        <p className="d-lead">
          <T hi="Apps aur tools jo humne khud banaye hain. Free hain, use karo." en="Apps and tools we built ourselves. They are free, go use them." />
        </p>
        <ListFilter placeholder="Search: video, DSA, lyrics…" />
        <div className="d-cards">
          {TOOLS.map((t) => (
            <Link key={t.name} href={t.href} className="d-card">
              <span className="d-card-top">{t.kind}</span>
              <h2>{t.name}</h2>
              <p>
                <T hi={t.what} en={t.whatEn} />
              </p>
              <span className="d-card-cta">{t.cta}</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
