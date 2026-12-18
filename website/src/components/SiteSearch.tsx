"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { matches, toWords } from "@/lib/match";
import { T } from "./T";

/** t = title, k = kind shown on the right, x = extra words to match */
export type SearchItem = { t: string; href: string; k: string; x?: string };

/** Searches the whole site: notes, interview topics, jobs, projects, roadmaps, visualizers. */
export function SiteSearch({
  items,
  placeholder = "Search: SQL, TCS, RAG, BFS…",
  label = "Search the site",
}: {
  items: SearchItem[];
  placeholder?: string;
  label?: string;
}) {
  const [q, setQ] = useState("");
  const words = useMemo(() => toWords(q), [q]);
  const hits = useMemo(() => {
    if (!words.length) return [];
    return items
      .map((i) => {
        if (!matches(`${i.t} ${i.k} ${i.x ?? ""}`, words)) return null;
        return { i, score: words.filter((w) => matches(i.t, [w])).length };
      })
      .filter((h) => h !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 7);
  }, [items, words]);

  return (
    <div className="h-search" role="search">
      <label className="d-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label={label} />
      </label>
      {words.length > 0 && (
        <ul className="d-list h-hits" aria-live="polite">
          {hits.map(({ i }) => (
            <li key={i.href + i.t}>
              <Link href={i.href}>
                <span>{i.t}</span>
                <small>{i.k}</small>
              </Link>
            </li>
          ))}
          {!hits.length && (
            <li className="h-nohit">
              <T hi="Iske liye abhi kuch nahi mila. Koi chhota word try karo." en="Nothing found yet. Try a shorter word." />
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
