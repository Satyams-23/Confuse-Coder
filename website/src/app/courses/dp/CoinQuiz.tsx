"use client";

import { useState } from "react";
import { T } from "@/components/T";

/** fewest coins for 0 to 6 rupees with coins 1, 3 and 4 */
const DP = [0, 1, 2, 1, 1, 2, 2];

/** The first question of the coin lesson: guess, then see the filled table. */
export function CoinQuiz() {
  const [pick, setPick] = useState<number | null>(null);
  const open = pick !== null;
  return (
    <div className="q dp-quiz">
      {open ? (
        <svg viewBox="0 0 400 150" role="img" aria-label={`Fewest coins for 0 to 6 rupees: ${DP.join(", ")}`}>
          {DP.map((n, i) => (
            <g key={i}>
              <text className="dp-small" x={35 + i * 55} y="26" textAnchor="middle">
                ₹{i}
              </text>
              <rect x={10 + i * 55} y="38" width="50" height="50" rx="8" fill={i === 6 ? "#FF6A1A" : i === 3 ? "#FFCB3D" : "#fff"} />
              <text className="dp-num" x={35 + i * 55} y="71" textAnchor="middle">
                {n}
              </text>
            </g>
          ))}
          <path d="M200 94Q282 136 361 96" />
          <text className="dp-small" x="282" y="140" textAnchor="middle">
            + ₹3
          </text>
        </svg>
      ) : (
        <svg viewBox="0 0 400 150" role="img" aria-label="Coins of 1, 3 and 4 rupees">
          {[1, 3, 4].map((c, i) => (
            <g key={c}>
              <circle cx={80 + i * 120} cy="75" r="46" fill={["#FFCB3D", "#FF6A1A", "#D98A3D"][i]} />
              <text className="dp-coin" x={80 + i * 120} y="87" textAnchor="middle">
                {c}
              </text>
            </g>
          ))}
        </svg>
      )}
      <div className="q-opts">
        {[2, 3, 4, 6].map((n) => (
          <button key={n} type="button" aria-pressed={pick === n} onClick={() => setPick(n)}>
            {n}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {open && (
          <p>
            <b>{pick === 2 ? <T hi="Sahi! 2 coins: 3 + 3." en="Right! 2 coins: 3 + 3." /> : <T hi="Jawab 2 hai: 3 + 3." en="The answer is 2: 3 + 3." />}</b>{" "}
            <T
              hi="Har baar sabse bada coin lo toh 4 + 1 + 1, yaani 3 coins. DP chhoti rakam ke jawab save karta hai, aur ₹6 ka jawab ₹3 ke jawab se banta hai."
              en="Always taking the biggest coin gives 4 + 1 + 1, which is 3 coins. DP saves the answers for smaller amounts, and ₹6 is built from the answer for ₹3."
            />
          </p>
        )}
      </div>
    </div>
  );
}
