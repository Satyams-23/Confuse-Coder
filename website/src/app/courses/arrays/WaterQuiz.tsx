"use client";

import { useState } from "react";
import { T } from "@/components/T";

/** same walls as the lesson; 8 and 7 hold the most */
const WALLS = [3, 8, 5, 2, 7, 4];
const BEST = 21;
const at = (i: number) => `calc((100% - 44px) * ${i / 5})`;

/** Tap two walls and see how much water stays between them. */
export function WaterQuiz() {
  const [picked, setPicked] = useState<number[]>([]);
  const [a, b] = [...picked].sort((x, y) => x - y);
  const full = picked.length === 2;
  const level = full ? Math.min(WALLS[a], WALLS[b]) : 0;
  const water = full ? level * (b - a) : 0;

  const tap = (i: number) => setPicked((p) => (p.length === 2 ? [i] : p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  return (
    <div className="q">
      <div className="ar-tank">
        {full && <span className="ar-water" style={{ left: `calc(${at(a)} + 22px)`, width: `calc((100% - 44px) * ${(b - a) / 5})`, height: level * 22 }} />}
        {WALLS.map((h, i) => (
          <button key={i} type="button" aria-pressed={picked.includes(i)} aria-label={`Wall ${i + 1}, height ${h}`} style={{ left: at(i) }} onClick={() => tap(i)}>
            <i style={{ height: h * 22 }} />
            {h}
          </button>
        ))}
      </div>
      <div className="ar-say" aria-live="polite">
        {!full ? (
          <p>{picked.length === 1 ? <T hi="Ab doosri deewar chuno." en="Now pick the second wall." /> : <T hi="Pehli deewar chuno." en="Pick the first wall." />}</p>
        ) : water === BEST ? (
          <p>
            <b>
              <T hi="7 × 3 = 21. Yahi sabse zyada hai." en="7 × 3 = 21. That is the most." />
            </b>{" "}
            <T
              hi="Yahan 15 jodiyan hain, ek ek dekh sakte ho. 1 lakh deewar hon toh? Lesson mein dekho ki har baar ek deewar kaise chhodte hain."
              en="With 6 walls you can try all 15 pairs. With 100,000 walls you can’t. The lesson shows how to drop one wall at every step."
            />
          </p>
        ) : (
          <p>
            <b>
              {level} × {b - a} = {water}.
            </b>{" "}
            <T hi="Isse zyada bhi ruk sakta hai." en="Another pair holds more." />{" "}
            <button type="button" className="ar-show" onClick={() => setPicked([1, 4])}>
              <T hi="Jawab dikhao" en="Show the answer" />
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
