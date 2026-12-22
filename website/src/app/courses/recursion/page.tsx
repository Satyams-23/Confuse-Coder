import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Pizza } from "@/components/Pizza";
import { PizzaQuiz } from "@/components/PizzaQuiz";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { LESSON_COUNT, LEVELS, PRACTICE_COUNT, RECURSION_BUY } from "@/lib/courses";
import "../../docs.css";
import "../course.css";
import "./recursion.css";

export const metadata: Metadata = {
  title: "Recursion + Backtracking course · Confuse Coder",
  description: "Learn recursion in 6 levels, from the first function call to a Sudoku solver. Pictures, practice and solutions, in English and Hinglish.",
};

const FILES = "/courses/recursion";

const PEEK: { page: number; hi: string; en: string }[] = [
  { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
  { page: 3, hi: "Code se pehle picture", en: "A picture before the code" },
  { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
];

const GET: [string, string][] = [
  ["Phone par padhne layak workbook, English aur Hinglish dono PDF", "A workbook made for your phone, as English and Hinglish PDFs"],
  [`${LESSON_COUNT} lessons mein ${PRACTICE_COUNT} practice problems, hint alag aur solution alag`, `${PRACTICE_COUNT} practice problems across ${LESSON_COUNT} lessons, with hints and solutions kept apart`],
  ["C++ code files jo seedha run hoti hain", "C++ code files that run as they are"],
  ["Har level ke end mein ek boss problem", "A boss problem at the end of every level"],
  ["Revision Kit: kaunsa pattern kab, common bugs, 1 page ki cheat sheet aur 2 mock tests", "A Revision Kit: which pattern to use when, common bugs, a one-page cheat sheet and 2 mock tests"],
];

const PATHS: { who: [string, string]; how: [string, string] }[] = [
  {
    who: ["Pehli baar seekh rahe ho", "Learning it for the first time"],
    how: ["Level 1 se shuru karo aur order mein chalo.", "Start at Level 1 and go in order."],
  },
  {
    who: ["Thoda aata hai", "You know some of it"],
    how: ["Har level ke shuru mein 3 sawaal ka quick test hai. Teeno sahi, toh agle level par jao.", "Each level opens with a 3-question quick test. Get all three right and move to the next level."],
  },
  {
    who: ["Interview paas hai", "Your interview is close"],
    how: ["Pehle Revision Kit, phir sirf boss problems.", "Start with the Revision Kit, then solve only the boss problems."],
  },
];

const FAQ: { q: [string, string]; a: [string, string] }[] = [
  {
    q: ["Recursion bilkul nahi aata. Chalega?", "I don’t know recursion at all. Is that okay?"],
    a: [
      "Haan, Level 1 zero se shuru hota hai. Bas C++ mein loop, function aur vector aane chahiye.",
      "Yes, Level 1 starts from zero. You only need loops, functions and vectors in C++.",
    ],
  },
  {
    q: ["Main Java ya Python use karta/karti hoon", "I use Java or Python"],
    a: [
      "Pictures, idea aur practice har language mein kaam aayenge, lekin code abhi sirf C++ mein hai.",
      "The pictures, ideas and practice work in any language, but the code is only in C++ for now.",
    ],
  },
  {
    q: ["Kya isme poora DSA hai?", "Does this cover all of DSA?"],
    a: [
      "Nahi. Ye course recursion aur backtracking ka hai, aur DP ki shuruaat tak le jaata hai. Graphs, trees aur baaki topics isme nahi hain.",
      "No. This course covers recursion and backtracking, and takes you to the start of DP. Graphs, trees and other topics are not included.",
    ],
  },
  {
    q: ["Pasand na aaye toh?", "What if I don’t like it?"],
    a: [
      "Khareedne ke 7 din ke andar Topmate par message karo. Poora paisa wapas milega.",
      "Message me on Topmate within 7 days of buying and you get a full refund.",
    ],
  },
  {
    q: ["English lun ya Hinglish?", "English or Hinglish?"],
    a: [
      "Dono milenge. Hinglish se samjho, English se interview ke words pakdo.",
      "You get both. Read whichever is easier for you.",
    ],
  },
];

/** Six slices = six levels. Each slice jumps to its level. */
function LevelPizza() {
  const pt = (deg: number, r: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
  };
  return (
    <svg className="r-pizza" viewBox="-104 -104 208 208" role="group" aria-label="6 levels">
      {LEVELS.map((l, i) => {
        const from = -90 + i * 60;
        const [dx, dy] = pt(from + 30, 4).split(" ");
        const [x, y] = pt(from + 30, 58).split(" ").map(Number);
        const wedge = (r: number) => `M0 0L${pt(from, r)}A${r} ${r} 0 0 1 ${pt(from + 60, r)}Z`;
        return (
          <a key={l.en} href={`#level-${i + 1}`} aria-label={`Level ${i + 1}: ${l.en}`}>
            <g transform={`translate(${dx} ${dy})`}>
              <path d={wedge(98)} fill="#D98A3D" />
              <path d={wedge(85)} fill="#E2502B" />
              <path d={wedge(79)} fill="#FFCB3D" />
              <text x={x} y={y + 10} textAnchor="middle">
                {i + 1}
              </text>
            </g>
          </a>
        );
      })}
    </svg>
  );
}

export default function RecursionCourse() {
  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / <span>Recursion</span>
        </nav>

        <section className="c-hero">
          <div>
            <h1 className="d-h1 c-title">
              <T hi="Recursion, is baar samajh aayega" en="Recursion that finally makes sense" />
            </h1>
            <p className="d-lead">
              <T
                hi={`${LEVELS.length} levels, ${LESSON_COUNT} chhote lessons. Pizza ke sawaal se shuru, Sudoku solver tak.`}
                en={`${LEVELS.length} levels, ${LESSON_COUNT} short lessons. Start with a pizza question, end with a Sudoku solver.`}
              />
            </p>
            <div className="d-actions">
              <a className="d-btn primary" href="#sample">
                <T hi="Ek lesson padho" en="Read a lesson" />
              </a>
              <a className="d-btn" href="#levels">
                <T hi="Levels dekho" en="See the levels" />
              </a>
            </div>
          </div>
          <LevelPizza />
        </section>

        <section className="c-block r-quiz">
          <div>
            <h2 className="c-h2">
              <T hi="3 toppings. Kitne alag pizza?" en="3 toppings. How many different pizzas?" />
            </h2>
            <p className="c-sub">
              <T hi="Cheese, olives, paneer. Jo chaho daalo, jo chaho chhodo. Pehle guess karo." en="Cheese, olives, paneer. Add what you like, leave out what you don’t. Guess first." />
            </p>
            <div className="r-tops">
              {(["c", "o", "p"] as const).map((t) => (
                <Pizza key={t} t={t} size={72} />
              ))}
            </div>
          </div>
          <PizzaQuiz />
        </section>

        <section className="c-block">
          <h2 className="c-h2">
            <T hi="Course se kya badlega" en="What changes after the course" />
          </h2>
          <div className="c-two">
            <p className="c-say">
              <small>
                <T hi="Aaj" en="Today" />
              </small>
              <T hi="Code padh kar samajh aata hai, par khud likhne baitho toh pehli line par hi atak jaate ho." en="You follow the code when you read it, but get stuck on the first line when you write it." />
            </p>
            <p className="c-say good">
              <small>
                <T hi="Level 6 ke baad" en="After Level 6" />
              </small>
              <T
                hi="Naya sawaal dekhkar tum poochte ho: yahan choice kya hai, rukna kab hai, aur undo kya karna hai? Phir code khud likhte ho."
                en="You look at a new problem and ask: what is the choice, when do I stop, and what do I undo? Then you write the code yourself."
              />
            </p>
          </div>
        </section>

        <section className="c-block" id="levels">
          <h2 className="c-h2">
            <T hi="6 levels, ek ke upar ek" en="6 levels, each built on the last" />
          </h2>
          <div className="c-modules">
            {LEVELS.map((l, i) => (
              <details key={l.en} id={`level-${i + 1}`} open={i === 3}>
                <summary>
                  <span className="c-mod-n">{i + 1}</span>
                  <span className="c-mod-t">
                    <T hi={l.hi} en={l.en} />
                    <small>
                      <T hi={l.gain.hi} en={l.gain.en} />
                    </small>
                  </span>
                </summary>
                <ol>
                  {l.lessons.map((x) => (
                    <li key={x.en}>
                      <span className="c-kind">Lesson</span>
                      {x.en === "Subsets" ? (
                        <a href="#sample">
                          <T hi="Subsets: ye abhi padh sakte ho" en="Subsets: you can read this one now" />
                        </a>
                      ) : (
                        <T hi={x.hi} en={x.en} />
                      )}
                    </li>
                  ))}
                  <li>
                    <span className="c-kind k-practice">Boss</span>
                    <T hi={l.boss.hi} en={l.boss.en} />
                  </li>
                </ol>
              </details>
            ))}
          </div>
        </section>

        <section className="c-block">
          <h2 className="c-h2">
            <T hi="Tum kahan se shuru karoge?" en="Where should you start?" />
          </h2>
          <dl className="r-paths">
            {PATHS.map((p) => (
              <div key={p.who[1]}>
                <dt>
                  <T hi={p.who[0]} en={p.who[1]} />
                </dt>
                <dd>
                  <T hi={p.how[0]} en={p.how[1]} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="c-block" id="sample">
          <h2 className="c-h2">
            <T hi="Subsets lesson padhkar dekho" en="Read the Subsets lesson" />
          </h2>
          <p className="c-sub">
            <T hi="10 page, phone ke size ke. Poore course ka har lesson aisa hi hoga." en="10 pages, sized for your phone. Every lesson in the course follows this format." />
          </p>
          <div className="d-actions r-dl">
            <a className="d-btn primary" href={`${FILES}/subsets-english.pdf`} target="_blank">
              English PDF
            </a>
            <a className="d-btn" href={`${FILES}/subsets-hinglish.pdf`} target="_blank">
              Hinglish PDF
            </a>
          </div>
          <div className="r-peek" tabIndex={0} role="group" aria-label="Sample pages">
            {PEEK.map((p) => (
              <figure key={p.page}>
                {(["en", "hi"] as const).map((l) => (
                  <Image key={l} data-l={l} src={`${FILES}/subsets-${l}-${p.page}.webp`} alt={`Subsets lesson, page ${p.page}`} width={390} height={760} sizes="(max-width: 600px) 72vw, 330px" />
                ))}
                <figcaption>
                  <T hi={p.hi} en={p.en} />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="c-block c-kit" id="get">
          <div>
            <h2>
              <T hi="Course mein kya milega" en="What you get" />
            </h2>
            <ul className="c-ticks r-get">
              {GET.map(([hi, en]) => (
                <li key={en}>
                  <T hi={hi} en={en} />
                </li>
              ))}
            </ul>
          </div>
          <div className="c-buy">
            <p className="c-price">
              ₹{RECURSION_BUY.price}
              <small>
                <T hi="ek baar" en="one time" />
              </small>
            </p>
            {RECURSION_BUY.next && (
              <p className="r-wait-sub">
                <T
                  hi={`Pehle ${RECURSION_BUY.next.after} logon ke liye. Uske baad ₹${RECURSION_BUY.next.price}.`}
                  en={`For the first ${RECURSION_BUY.next.after} buyers. After that it’s ₹${RECURSION_BUY.next.price}.`}
                />
              </p>
            )}
            {RECURSION_BUY.url ? (
              <a className="d-btn primary" href={RECURSION_BUY.url} target="_blank" rel="noreferrer">
                <T hi="Topmate par lo" en="Get it on Topmate" />
              </a>
            ) : (
              <p className="r-wait-sub">
                <T hi="Topmate par jaldi khulega." en="Opens on Topmate soon." />
              </p>
            )}
          </div>
        </section>

        <section className="c-block c-faq">
          <h2 className="c-h2">
            <T hi="Sawaal" en="FAQ" />
          </h2>
          {FAQ.map((f) => (
            <details key={f.q[1]}>
              <summary>
                <T hi={f.q[0]} en={f.q[1]} />
              </summary>
              <p>
                <T hi={f.a[0]} en={f.a[1]} />
              </p>
            </details>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
