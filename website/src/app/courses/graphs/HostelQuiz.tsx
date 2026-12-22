"use client";

import { useState } from "react";
import { T } from "@/components/T";

/** x, y and the day each room hears the rumour. Same floor as the BFS lesson. */
const ROOMS: [number, number, number][] = [[50, 190, 0], [50, 70, 1], [150, 190, 1], [150, 70, 2], [250, 190, 2], [250, 70, 3], [350, 190, 3], [350, 70, 4]];
const LINKS = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 5], [4, 6], [5, 7], [6, 7]];
const FILL = ["#FF6A1A", "#FFCB3D", "#FFCB3D", "#FFCB3D", "#FF6A1A"];

/** The first question of the BFS lesson: guess the day, then see every room's day. */
export function HostelQuiz() {
  const [pick, setPick] = useState<number | null>(null);
  const open = pick !== null;
  return (
    <div className="q g-quiz">
      <svg viewBox="0 0 400 250" role="img" aria-label="8 rooms, 0 to 7, joined where students are friends">
        {LINKS.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={ROOMS[a][0]} y1={ROOMS[a][1]} x2={ROOMS[b][0]} y2={ROOMS[b][1]} />
        ))}
        {ROOMS.map(([x, y, day], n) => (
          <g key={n}>
            <circle cx={x} cy={y} r="24" fill={open ? FILL[day] : n === 0 ? "#FF6A1A" : n === 7 ? "#FFCB3D" : "#fff"} />
            <text className="g-room" x={x} y={y + 7} textAnchor="middle">
              {n}
            </text>
            {(open || n === 0) && (
              <text className="g-day" x={x} y={y < 100 ? y - 36 : y + 48} textAnchor="middle">
                day {day}
              </text>
            )}
          </g>
        ))}
      </svg>
      <div className="q-opts">
        {[3, 4, 5, 7].map((n) => (
          <button key={n} type="button" aria-pressed={pick === n} onClick={() => setPick(n)}>
            {n}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {open && (
          <p>
            <b>{pick === 4 ? <T hi="Sahi! Day 4." en="Right! Day 4." /> : <T hi="Jawab day 4 hai." en="The answer is day 4." />}</b>{" "}
            <T
              hi="Har din baat ek dost aage jaati hai: pehle 1 aur 2, phir 3 aur 4, phir 5 aur 6, phir 7. Yahi BFS hai."
              en="The rumour moves one friend further each day: first 1 and 2, then 3 and 4, then 5 and 6, then 7. That is BFS."
            />
          </p>
        )}
      </div>
    </div>
  );
}
