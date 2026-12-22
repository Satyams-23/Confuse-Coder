import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { DP_BUY, DP_LESSONS, DP_LEVELS } from "@/lib/dp-course";
import { CoinQuiz } from "./CoinQuiz";
import "../../docs.css";
import "../course.css";
import "../recursion/recursion.css";
import "./dp.css";

export const metadata: Metadata = {
  title: "Dynamic Programming course · Confuse Coder",
  description: "Learn dynamic programming in 6 levels, from one repeated question to bags, strings, trees and bitmasks. Pictures, practice and solutions, in English and Hinglish.",
};

const FILES = "/courses/dp";

const PEEK: { page: number; hi: string; en: string }[] = [
  { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
  { page: 3, hi: "Table kaise bharti hai, picture mein", en: "How the table fills, in a picture" },
  { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
];

const GET: [string, string][] = [
  ["Phone par padhne layak workbook, English aur Hinglish dono PDF", "A workbook made for your phone, as English and Hinglish PDFs"],
  [`${DP_LESSONS} lessons mein ${DP_LESSONS * 2} practice problems, hint alag aur solution alag`, `${DP_LESSONS * 2} practice problems across ${DP_LESSONS} lessons, with hints and solutions kept apart`],
  ["C++ code files jo seedha run hoti hain", "C++ code files that run as they are"],
  ["Har level ke end mein ek boss problem", "A boss problem at the end of every level"],
  ["Revision Kit: kaunsa pattern kab, common bugs, 2 page ki cheat sheet aur 2 mock tests", "A Revision Kit: which pattern to use when, common bugs, a two-page cheat sheet and 2 mock tests"],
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
    q: ["Pehle Recursion course karna zaroori hai?", "Do I need the Recursion course first?"],
    a: [
      "Nahi. Bas itna pata ho ki function khud ko call kar sakta hai, aur C++ mein loop, function aur vector aane chahiye.",
      "No. It’s enough to know that a function can call itself, plus loops, functions and vectors in C++.",
    ],
  },
  {
    q: ["Java ya Python walon ke liye?", "I use Java or Python"],
    a: [
      "Pictures, idea aur practice har language mein kaam aayenge, lekin code abhi sirf C++ mein hai.",
      "The pictures, ideas and practice work in any language, but the code is only in C++ for now.",
    ],
  },
  {
    q: ["DP bahut mushkil lagta hai. Mujhse ho jaayega?", "DP feels too hard. Will I manage?"],
    a: [
      "Level 1 ek chhote sawaal se shuru hota hai aur har lesson mein bas ek nayi cheez aati hai. Pehle upar wala free lesson padho, usse pata chal jaayega ki ye tarika tumhare liye sahi hai ya nahi.",
      "Level 1 starts with a small question, and each lesson adds one new thing. Read the free lesson above first. It will show you if this way of teaching suits you.",
    ],
  },
  {
    q: ["English lun ya Hinglish?", "English or Hinglish?"],
    a: [
      "Dono milenge. Hinglish se samjho, English se interview ke words pakdo.",
      "You get both. Read whichever is easier for you.",
    ],
  },
  {
    q: ["Pasand na aaye toh?", "What if I don’t like it?"],
    a: [
      "Khareedne ke 7 din ke andar Topmate par message karo. Poora paisa wapas milega.",
      "Message me on Topmate within 7 days of buying and you get a full refund.",
    ],
  },
];

/** Six cells of a dp table = six levels, same drawing as the PDF cover. Each cell jumps to its level. */
const CELLS = ["#FF6A1A", "#FFCB3D", "#fff", "#FFCB3D", "#D98A3D", "#FF6A1A"].map((fill, i) => ({ fill, x: 12 + (i % 2) * 174, y: 10 + Math.floor(i / 2) * 110 }));
const STEPS = [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]];

function LevelTable() {
  return (
    <svg className="dp-map" viewBox="0 0 330 330" role="group" aria-label="6 levels">
      {STEPS.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={CELLS[a].x + 66} y1={CELLS[a].y + 44} x2={CELLS[b].x + 66} y2={CELLS[b].y + 44} />
      ))}
      {CELLS.map((c, i) => (
        <a key={i} href={`#level-${i + 1}`} aria-label={`Level ${i + 1}: ${DP_LEVELS[i].en}`}>
          <rect x={c.x} y={c.y} width="132" height="88" rx="14" fill={c.fill} />
          <text x={c.x + 66} y={c.y + 55} textAnchor="middle">
            {i + 1}
          </text>
        </a>
      ))}
    </svg>
  );
}

export default function DpCourse() {
  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / <span>Dynamic Programming</span>
        </nav>

        <section className="c-hero">
          <div>
            <h1 className="d-h1 c-title">
              <T hi="DP, is baar samajh aayega" en="DP that finally makes sense" />
            </h1>
            <p className="d-lead">
              <T
                hi={`${DP_LEVELS.length} levels, ${DP_LESSONS} chhote lessons. Ek dohraye hue sawaal se shuru, bag, strings, tree aur bitmask tak.`}
                en={`${DP_LEVELS.length} levels, ${DP_LESSONS} short lessons. Start with one repeated question, end with bags, strings, trees and bitmasks.`}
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
          <LevelTable />
        </section>

        <section className="c-block r-quiz">
          <div>
            <h2 className="c-h2">
              <T hi="Vending machine ko 6 rupaye wapas dene hain. Kam se kam kitne coins?" en="A vending machine owes you 6 rupees. What is the fewest coins it can give?" />
            </h2>
            <p className="c-sub">
              <T hi="Machine mein sirf 1, 3 aur 4 ke coins hain, har ek jitne chahiye. Pehle guess karo." en="It only has coins of 1, 3 and 4, and plenty of each. Guess first." />
            </p>
          </div>
          <CoinQuiz />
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
              <T hi="Solution padhkar samajh aata hai, par naye sawaal mein dp table kya hogi, ye nahi soojhta." en="You follow a DP solution when you read it, but can’t tell what the table should hold in a new problem." />
            </p>
            <p className="c-say good">
              <small>
                <T hi="Level 6 ke baad" en="After Level 6" />
              </small>
              <T
                hi="Naye sawaal par tum chaar cheezein poochte ho: dp ka matlab kya, aakhri choice kya, pehle se kya pata hai, aur kis order mein bharna hai. Code inhi jawabon se banta hai."
                en="You ask four things about a new problem: what does dp mean, what was the last choice, what is already known, and in which order do I fill it? The code comes from those answers."
              />
            </p>
          </div>
        </section>

        <section className="c-block" id="levels">
          <h2 className="c-h2">
            <T hi="6 levels, ek ke upar ek" en="6 levels, each built on the last" />
          </h2>
          <div className="c-modules">
            {DP_LEVELS.map((l, i) => (
              <details key={l.en} id={`level-${i + 1}`} open={i === 0}>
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
                      {x.en === "Use it again and again" ? (
                        <a href="#sample">
                          <T hi="Jitni baar chaho: ye abhi padh sakte ho" en="Use it again and again: you can read this one now" />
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
            <T hi="Coins wala lesson padhkar dekho" en="Read the coin lesson" />
          </h2>
          <p className="c-sub">
            <T hi="10 page, phone ke size ke. Course ka har lesson aisa hi hai." en="10 pages, sized for your phone. Every lesson in the course follows this format." />
          </p>
          <div className="d-actions r-dl">
            <a className="d-btn primary" href={`${FILES}/coins-english.pdf`} target="_blank">
              English PDF
            </a>
            <a className="d-btn" href={`${FILES}/coins-hinglish.pdf`} target="_blank">
              Hinglish PDF
            </a>
          </div>
          <div className="r-peek" tabIndex={0} role="group" aria-label="Sample pages">
            {PEEK.map((p) => (
              <figure key={p.page}>
                {(["en", "hi"] as const).map((l) => (
                  <Image key={l} data-l={l} src={`${FILES}/coins-${l}-${p.page}.webp`} alt={`Coin lesson, page ${p.page}`} width={390} height={760} sizes="(max-width: 600px) 72vw, 330px" />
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
              ₹{DP_BUY.price}
              <small>
                <T hi="ek baar" en="one time" />
              </small>
            </p>
            {DP_BUY.next && (
              <p className="r-wait-sub">
                <T
                  hi={`Pehle ${DP_BUY.next.after} logon ke liye. Uske baad ₹${DP_BUY.next.price}.`}
                  en={`For the first ${DP_BUY.next.after} buyers. After that it’s ₹${DP_BUY.next.price}.`}
                />
              </p>
            )}
            {DP_BUY.url ? (
              <a className="d-btn primary" href={DP_BUY.url} target="_blank" rel="noreferrer">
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
