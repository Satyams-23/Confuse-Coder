"use client";

import { useEffect, useRef, useState } from "react";
import { matches, toWords } from "@/lib/match";

const ROWS = ".d-list > li, .d-cards > .d-card, .iq-list > details, .iq-areas > li";

/** textContent glues neighbours together ("EP 08" + "RAG" = "EP 08RAG"), so join the pieces with spaces. */
function rowText(el: HTMLElement): string {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const parts: string[] = [];
  while (walk.nextNode()) parts.push(walk.currentNode.nodeValue ?? "");
  return parts.join(" ");
}

/** Search box for a section page. The lists are plain server HTML, so this only hides the rows on the same page
    that don't match, plus any group left empty. Works for d- lists, cards and interview questions. */
export function ListFilter({ placeholder }: { placeholder: string }) {
  const [q, setQ] = useState("");
  const [found, setFound] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);

  // A search result on /interview links to one question (#q12): open it.
  useEffect(() => {
    const el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    if (!(el instanceof HTMLDetailsElement)) return;
    el.open = true;
    el.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    const main = box.current?.closest("main");
    if (!main) return;
    const words = toWords(q);
    const rows = [...main.querySelectorAll<HTMLElement>(ROWS)];
    main.toggleAttribute("data-searching", words.length > 0);
    let n = 0;
    for (const r of rows) {
      const on = matches(rowText(r), words);
      r.toggleAttribute("data-off", !on);
      if (on) n++;
    }
    for (const g of main.querySelectorAll<HTMLElement>(".d-group")) {
      const own = rows.filter((r) => g.contains(r));
      g.toggleAttribute("data-off", own.length ? own.every((r) => r.hasAttribute("data-off")) : words.length > 0);
    }
    setFound(words.length ? n : null);
  }, [q]);

  return (
    <div className="d-find" role="search" ref={box}>
      <label className="d-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} aria-label="Search this page" />
        {q && (
          <button type="button" onClick={() => setQ("")}>
            Clear
          </button>
        )}
      </label>
      <p className="d-found" aria-live="polite">
        {found === null ? "" : found === 0 ? "Kuch nahi mila. Koi chhota word try karo." : `${found} mile`}
      </p>
    </div>
  );
}
