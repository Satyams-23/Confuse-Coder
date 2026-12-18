"use client";

import Link from "next/link";
import { T } from "./T";
import { useMemo, useState } from "react";
import { matches, toWords } from "@/lib/match";
import { groupsIn, TOPIC_NAME, type TopicId } from "@/lib/topics";

export type NoteRow = {
  href: string;
  account: "dsa" | "dev";
  topic: TopicId;
  ep: string;
  title: string;
  excerpt: string;
  titleEn?: string;
  excerptEn?: string;
  group: string;
  keyword: string;
};

const TABS: ("all" | TopicId)[] = ["all", "ai-ml", "backend", "dsa", "career"];

export function NotesIndex({ notes }: { notes: NoteRow[] }) {
  const [active, setTab] = useState<"all" | TopicId>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const groups = useMemo(() => {
    const words = toWords(q);
    const list = notes.filter(
      (n) => (active === "all" || n.topic === active) && matches(`${n.title} ${n.excerpt} ${n.titleEn ?? ""} ${n.excerptEn ?? ""} ${n.keyword}`, words),
    );
    return groupsIn(list.map((n) => n.group)).map((name) => {
      const rows = list.filter((n) => n.group === name);
      const handle = rows[0].account === "dev" ? "@confuse__coder.dev" : "@confuse__coder";
      const eps = rows.map((r) => r.ep).filter((e) => e.startsWith("EP")).sort();
      const range = eps.length > 1 ? ` · ${eps[0]} – ${eps[eps.length - 1]}` : "";
      return { key: name, name, handle, rows, range };
    });
  }, [notes, active, q]);

  const count = (a: "all" | TopicId) => notes.filter((n) => a === "all" || n.topic === a).length;
  const searching = q.trim().length > 0;
  const openGroup = groups.find((g) => g.key === open) ?? null;
  const total = groups.reduce((t, g) => t + g.rows.length, 0);

  return (
    <>
      <div className="d-toolbar">
        <div className="d-tabs" role="group" aria-label="Topic">
          {TABS.map((a) => (
            <button key={a} className="d-tab" aria-pressed={active === a} onClick={() => { setTab(a); setOpen(null); }}>
              {a === "all" ? "All" : TOPIC_NAME[a]}
              <small>{count(a)}</small>
            </button>
          ))}
        </div>
        <label className="d-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: RAG, login, BFS…" aria-label="Search notes" />
        </label>
      </div>

      {active === "dsa" && !searching && !openGroup && (
        <p className="d-viz-link">
          <T hi="Algorithms ko chalte hue dekho:" en="Watch algorithms run:" /> <Link href="/visualize">Visualizers →</Link>
        </p>
      )}

      {searching || openGroup ? (
        (openGroup ? [openGroup] : groups).map((g) => (
          <section key={g.key} className="d-group">
            {openGroup && (
              <button className="d-back" onClick={() => setOpen(null)}>
                ← Back
              </button>
            )}
            <h2 className="d-group-h">
              {g.name} <span>{g.rows.length}</span>
            </h2>
            <ul className="d-list">
              {g.rows.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="d-row">
                    <span className="d-ep">{n.ep}</span>
                    <span>
                      <span className="d-row-title">{n.titleEn ? <T hi={n.title} en={n.titleEn} /> : n.title}</span>
                      {n.excerpt && (
                        <span className="d-row-sub">{n.excerptEn ? <T hi={n.excerpt} en={n.excerptEn} /> : n.excerpt}</span>
                      )}
                    </span>
                    <span className="d-row-tag">Read →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <div className="d-seasons">
          {groups.map((g) => (
            <div key={g.key} className="d-season">
              <button className="d-season-head" onClick={() => setOpen(g.key)}>
                <span className="d-season-handle">{g.handle}</span>
                <span className="d-season-name">{g.name}</span>
                <span className="d-season-meta">
                  {g.rows.length} {g.rows.length === 1 ? "note" : "notes"}
                  {g.range}
                </span>
              </button>
              <ul className="d-season-list">
                {g.rows.slice(0, 5).map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>
                      <span className="d-ep">{n.ep}</span>
                      <span className="d-season-t">{n.titleEn ? <T hi={n.title} en={n.titleEn} /> : n.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button className="d-season-more" onClick={() => setOpen(g.key)}>
                {g.rows.length > 5 ? `Saare ${g.rows.length} notes dekho →` : "Open →"}
              </button>
            </div>
          ))}
        </div>
      )}
      {!total && <p className="d-empty">
          <T hi="Is topic pe abhi notes nahi hain. Kisi reel pe comment karke batao." en="No notes on this topic yet. Tell us in a reel's comments." />
        </p>}
    </>
  );
}
