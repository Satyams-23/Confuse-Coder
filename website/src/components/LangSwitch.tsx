"use client";

import { useEffect, useState } from "react";

type Lang = "hi" | "en";
const KEY = "cc-lang";

/** Runs in <head> before the page paints, so a reader who picked English never sees Hinglish flash first. */
export const LANG_BOOT = `try{if(localStorage.getItem("${KEY}")==="en")document.documentElement.dataset.lang="en"}catch(e){}`;

export function LangSwitch() {
  const [lang, setLang] = useState<Lang>("hi");
  useEffect(() => setLang(document.documentElement.dataset.lang === "en" ? "en" : "hi"), []);

  const pick = (l: Lang) => {
    setLang(l);
    document.documentElement.dataset.lang = l;
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  };

  return (
    <div className="lang" role="group" aria-label="Language">
      {(["hi", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => pick(l)}>
          {l === "hi" ? "Hinglish" : "EN"}
        </button>
      ))}
      <style>{`
        .lang{display:flex;padding:2px;border:1px solid var(--line);border-radius:8px}
        .lang button{all:unset;cursor:pointer;padding:5px 9px;border-radius:6px;font-size:13px;color:var(--muted)}
        .lang button[aria-pressed="true"]{background:var(--fg);color:var(--bg);font-weight:600}
        .lang button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
      `}</style>
    </div>
  );
}
