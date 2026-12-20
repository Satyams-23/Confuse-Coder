"use client";

import { useEffect } from "react";

/** Makes the Copy buttons that the notes page adds to ```prompt boxes work. */
export function CopyPrompt() {
  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLButtonElement>("button[data-copy]");
      const text = b?.parentElement?.querySelector("pre")?.textContent;
      if (!b || !text) return;
      let ok = true;
      try {
        await navigator.clipboard.writeText(text.trimEnd());
      } catch {
        ok = false; // some in-app browsers block copying
      }
      b.textContent = ok ? "Copied" : "Hold the text to copy";
      setTimeout(() => (b.textContent = "Copy prompt"), 2000);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
