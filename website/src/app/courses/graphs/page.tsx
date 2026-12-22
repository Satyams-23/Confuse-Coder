import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { HostelQuiz } from "./HostelQuiz";
import { GRAPH_LESSONS, GRAPH_LEVELS, GRAPHS_BUY } from "./levels";
import "../../docs.css";
import "../course.css";
import "../recursion/recursion.css";
import "./graphs.css";

export const metadata: Metadata = {
  title: "Graphs course · Confuse Coder",
  description: "Learn graphs in 6 levels, from a metro map to Dijkstra, bridges and Word Ladder. Pictures, practice and solutions, in English and Hinglish.",
};

const FILES = "/courses/graphs";

const PEEK: { page: number; hi: string; en: string }[] = [
  { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
  { page: 4, hi: "Step by step picture, queue ke saath", en: "Step by step pictures, with the queue" },
  { page: 6, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
];

const GET: [string, string][] = [
  ["Phone par padhne layak workbook, English aur Hinglish dono PDF", "A workbook made for your phone, as English and Hinglish PDFs"],
  [`${GRAPH_LESSONS} lessons mein ${GRAPH_LESSONS * 2} practice problems, hint alag aur solution alag`, `${GRAPH_LESSONS * 2} practice problems across ${GRAPH_LESSONS} lessons, with hints and solutions kept apart`],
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
      "Nahi. Jahan recursion chahiye, wahan lesson mein hi samjhaya hai. Bas C++ mein loop, function aur vector aane chahiye.",
      "No. Where a lesson needs recursion, it explains it there. You only need loops, functions and vectors in C++.",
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
    q: ["Kya isme trees bhi hain?", "Does this cover trees too?"],
    a: [
      "Nahi. Tree kya hota hai, ye aata hai, par binary tree aur BST ke sawaal isme nahi hain.",
      "No. You learn what a tree is, but binary tree and BST problems are not included.",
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

/** Six nodes = six levels, same drawing as the PDF cover. Each node jumps to its level. */
const NODES: [number, number, string][] = [[62, 60, "#FF6A1A"], [198, 42, "#FFCB3D"], [286, 134, "#fff"], [166, 166, "#FFCB3D"], [50, 238, "#D98A3D"], [232, 284, "#FF6A1A"]];
const EDGES: [number, number, boolean][] = [[0, 3, false], [2, 5, false], [0, 4, false], [0, 1, true], [1, 2, true], [2, 3, true], [3, 4, true], [4, 5, true]];

function LevelGraph() {
  return (
    <svg className="g-map" viewBox="0 0 330 330" role="group" aria-label="6 levels">
      {EDGES.map(([a, b, on]) => (
        <line key={`${a}-${b}`} className={on ? "on" : undefined} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />
      ))}
      {NODES.map(([x, y, fill], i) => (
        <a key={i} href={`#level-${i + 1}`} aria-label={`Level ${i + 1}: ${GRAPH_LEVELS[i].en}`}>
          <circle cx={x} cy={y} r="35" fill={fill} />
          <text x={x} y={y + 10} textAnchor="middle">
            {i + 1}
          </text>
        </a>
      ))}
    </svg>
  );
}

export default function GraphsCourse() {
  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / <span>Graphs</span>
        </nav>

        <section className="c-hero">
          <div>
            <h1 className="d-h1 c-title">
              <T hi="Graphs, is baar samajh aayenge" en="Graphs that finally make sense" />
            </h1>
            <p className="d-lead">
              <T
                hi={`${GRAPH_LEVELS.length} levels, ${GRAPH_LESSONS} chhote lessons. Metro map se shuru, Dijkstra aur Word Ladder tak.`}
                en={`${GRAPH_LEVELS.length} levels, ${GRAPH_LESSONS} short lessons. Start with a metro map, end with Dijkstra, bridges and Word Ladder.`}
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
          <LevelGraph />
        </section>

        <section className="c-block r-quiz">
          <div>
            <h2 className="c-h2">
              <T hi="Hostel mein ek baat faili. Room 7 tak kis din pahunchegi?" en="A rumour starts in room 0. On which day does room 7 hear it?" />
            </h2>
            <p className="c-sub">
              <T hi="Line matlab dosti. Jise baat pata hai, wo agle din apne saare doston ko batata hai. Pehle guess karo." en="A line means two rooms are friends. Everyone who knows tells all their friends the next day. Guess first." />
            </p>
          </div>
          <HostelQuiz />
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
              <T hi="BFS aur DFS ka code yaad hai, par naye sawaal mein ye nahi dikhta ki graph kahan hai." en="You remember the BFS and DFS code, but can’t spot the graph in a new problem." />
            </p>
            <p className="c-say good">
              <small>
                <T hi="Level 6 ke baad" en="After Level 6" />
              </small>
              <T
                hi="Naya sawaal dekhkar tum poochte ho: node kya hai, edge kya hai, aur har edge ka kharcha same hai? Isi se sahi method mil jaata hai."
                en="You look at a new problem and ask: what is a node, what is an edge, and does every edge cost the same? The answers point to the right method."
              />
            </p>
          </div>
        </section>

        <section className="c-block" id="levels">
          <h2 className="c-h2">
            <T hi="6 levels, ek ke upar ek" en="6 levels, each built on the last" />
          </h2>
          <div className="c-modules">
            {GRAPH_LEVELS.map((l, i) => (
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
                      {x.en === "BFS: nearest first" ? (
                        <a href="#sample">
                          <T hi="BFS: ye abhi padh sakte ho" en="BFS: you can read this one now" />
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
            <T hi="BFS lesson padhkar dekho" en="Read the BFS lesson" />
          </h2>
          <p className="c-sub">
            <T hi="11 page, phone ke size ke. Course ka har lesson aisa hi hai." en="11 pages, sized for your phone. Every lesson in the course follows this format." />
          </p>
          <div className="d-actions r-dl">
            <a className="d-btn primary" href={`${FILES}/bfs-english.pdf`} target="_blank">
              English PDF
            </a>
            <a className="d-btn" href={`${FILES}/bfs-hinglish.pdf`} target="_blank">
              Hinglish PDF
            </a>
          </div>
          <div className="r-peek" tabIndex={0} role="group" aria-label="Sample pages">
            {PEEK.map((p) => (
              <figure key={p.page}>
                {(["en", "hi"] as const).map((l) => (
                  <Image key={l} data-l={l} src={`${FILES}/bfs-${l}-${p.page}.webp`} alt={`BFS lesson, page ${p.page}`} width={390} height={760} sizes="(max-width: 600px) 72vw, 330px" />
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
              ₹{GRAPHS_BUY.price}
              <small>
                <T hi="ek baar" en="one time" />
              </small>
            </p>
            {GRAPHS_BUY.next && (
              <p className="r-wait-sub">
                <T
                  hi={`Pehle ${GRAPHS_BUY.next.after} logon ke liye. Uske baad ₹${GRAPHS_BUY.next.price}.`}
                  en={`For the first ${GRAPHS_BUY.next.after} buyers. After that it’s ₹${GRAPHS_BUY.next.price}.`}
                />
              </p>
            )}
            {GRAPHS_BUY.url ? (
              <a className="d-btn primary" href={GRAPHS_BUY.url} target="_blank" rel="noreferrer">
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
