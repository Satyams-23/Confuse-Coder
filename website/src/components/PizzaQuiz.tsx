"use client";

import { useState } from "react";
import { Pizza } from "./Pizza";
import { T } from "./T";

const ALL = ["cop", "co", "cp", "c", "op", "o", "p", ""];

/** The first question of the Subsets lesson: guess, then see all 8 pizzas. */
export function PizzaQuiz() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="q">
      <div className="q-opts">
        {[3, 6, 8, 9].map((n) => (
          <button key={n} type="button" aria-pressed={pick === n} onClick={() => setPick(n)}>
            {n}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pick !== null && (
          <>
            <p>
              <b>
                {pick === 8 ? <T hi="Sahi! 8 pizza." en="Right! 8 pizzas." /> : <T hi="Jawab 8 hai." en="The answer is 8." />}
              </b>{" "}
              <T
                hi="Har topping par do raaste: lo ya chhodo. 2 × 2 × 2 = 8. Khaali pizza bhi gina jaata hai."
                en="Each topping has two paths: take it or skip it. 2 × 2 × 2 = 8. The plain pizza counts too."
              />
            </p>
            <div className="q-all">
              {ALL.map((t) => (
                <Pizza key={t} t={t} size={64} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
