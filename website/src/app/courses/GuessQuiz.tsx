"use client";

import { useState, type ReactNode } from "react";
import { T } from "@/components/T";
import type { Pair } from "./CourseView";

/** One question with four answers. `before` is the picture until the first tap, `after` shows the answer. */
export function GuessQuiz({ options, answer, before, after, right, wrong, why }: { options: Pair[]; answer: number; before: ReactNode; after: ReactNode; right: Pair; wrong: Pair; why: Pair }) {
  const [pick, setPick] = useState<number | null>(null);
  const say = pick === answer ? right : wrong;
  return (
    <div className="q cv-guess">
      {pick === null ? before : after}
      <div className={options.some((o) => o[1].length > 2) ? "q-opts cv-long" : "q-opts"}>
        {options.map((o, i) => (
          <button key={o[1]} type="button" aria-pressed={pick === i} onClick={() => setPick(i)}>
            <T hi={o[0]} en={o[1]} />
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pick !== null && (
          <p>
            <b>
              <T hi={say[0]} en={say[1]} />
            </b>{" "}
            <T hi={why[0]} en={why[1]} />
          </p>
        )}
      </div>
    </div>
  );
}
