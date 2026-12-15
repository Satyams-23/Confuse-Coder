"use client";

import { useEffect, useState } from "react";
import { deadline, isClosed, type Job } from "@/lib/jobs";

/** Homepage job rows: nearest last date first, then the newest rolling ones.
    The page is static, so the visitor's clock hides a job whose last date passed after the build. */
export function OpenJobs({ jobs, builtAt, max = 3 }: { jobs: Job[]; builtAt: number; max?: number }) {
  const [now, setNow] = useState(builtAt);
  useEffect(() => setNow(Date.now()), []);
  const open = jobs
    .filter((j) => !isClosed(j, now))
    .sort((a, b) => (deadline(a) ?? Infinity) - (deadline(b) ?? Infinity) || 0)
    .slice(0, max);
  return (
    <ul className="d-list">
      {open.map((j) => (
        <li key={j.url}>
          <a className="h-item" href={j.url} target="_blank" rel="noopener noreferrer">
            <span>
              <span className="d-row-title">{j.company}</span>
              <span className="d-row-sub">{j.role.replace(/\s*\(.*\)$/, "")}</span>
            </span>
            <span className={j.lastDate ? "d-due" : "d-roll"}>{j.lastDate ? `Last date ${j.lastDate}` : j.posted ? `Posted ${j.posted}` : "Open"}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
