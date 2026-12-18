import type { ReactNode } from "react";

/**
 * One piece of text in both languages. Both are in the page; CSS shows the one the reader picked
 * (html[data-lang], set by the switch in the menu and remembered in the browser). Hinglish is the default.
 */
export function T({ hi, en }: { hi: ReactNode; en: ReactNode }) {
  return (
    <>
      <span data-l="hi">{hi}</span>
      <span data-l="en" lang="en">
        {en}
      </span>
    </>
  );
}
