import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import type { Buy, Level } from "@/lib/courses";
import "../docs.css";
import "./course.css";
import "./recursion/recursion.css";
import "./parts.css";

/** [Hinglish, English] */
export type Pair = [string, string];

export type Course = {
  name: string;
  /** folder in public/courses, with <file>-english.pdf, <file>-hinglish.pdf and <file>-<en|hi>-<page>.webp */
  folder: string;
  sample: { file: string; lesson: string; title: Pair; peek: { page: number; hi: string; en: string }[] };
  levels: Level[];
  buy: Buy;
  title: Pair;
  lead: Pair;
  map: ReactNode;
  quiz: { ask: Pair; help: Pair; play: ReactNode };
  change: { now: Pair; then: Pair };
  faq: { q: Pair; a: Pair }[];
};

const PATHS: { who: Pair; how: Pair }[] = [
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

/** Every part of a course page that is the same for all courses. The course brings its words, map, quiz and sample. */
export function CourseView({ name, folder, sample, levels, buy, title, lead, map, quiz, change, faq }: Course) {
  const lessons = levels.reduce((n, l) => n + l.lessons.length, 0);
  const files = `/courses/${folder}`;
  const get: Pair[] = [
    ["Phone par padhne layak workbook, English aur Hinglish dono PDF", "A workbook made for your phone, as English and Hinglish PDFs"],
    [`${lessons} lessons mein ${lessons * 2} practice problems, hint alag aur solution alag`, `${lessons * 2} practice problems across ${lessons} lessons, with hints and solutions kept apart`],
    ["C++ code files jo seedha run hoti hain", "C++ code files that run as they are"],
    ["Har level ke end mein ek boss problem", "A boss problem at the end of every level"],
    ["Revision Kit: kaunsa pattern kab, common bugs, 2 page ki cheat sheet aur 2 mock tests", "A Revision Kit: which pattern to use when, common bugs, a two-page cheat sheet and 2 mock tests"],
  ];
  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/courses">Courses</Link> / <span>{name}</span>
        </nav>

        <section className="c-hero">
          <div>
            <h1 className="d-h1 c-title">
              <T hi={title[0]} en={title[1]} />
            </h1>
            <p className="d-lead">
              <T hi={`${levels.length} levels, ${lessons} chhote lessons. ${lead[0]}`} en={`${levels.length} levels, ${lessons} short lessons. ${lead[1]}`} />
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
          {map}
        </section>

        <section className="c-block r-quiz">
          <div>
            <h2 className="c-h2">
              <T hi={quiz.ask[0]} en={quiz.ask[1]} />
            </h2>
            <p className="c-sub">
              <T hi={quiz.help[0]} en={quiz.help[1]} />
            </p>
          </div>
          {quiz.play}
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
              <T hi={change.now[0]} en={change.now[1]} />
            </p>
            <p className="c-say good">
              <small>
                <T hi="Level 6 ke baad" en="After Level 6" />
              </small>
              <T hi={change.then[0]} en={change.then[1]} />
            </p>
          </div>
        </section>

        <section className="c-block" id="levels">
          <h2 className="c-h2">
            <T hi="6 levels, ek ke upar ek" en="6 levels, each built on the last" />
          </h2>
          <div className="c-modules">
            {levels.map((l, i) => (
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
                      {x.en === sample.lesson ? (
                        <a href="#sample">
                          <T hi={`${x.hi} (ye abhi padh sakte ho)`} en={`${x.en} (you can read this one now)`} />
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
            <T hi={sample.title[0]} en={sample.title[1]} />
          </h2>
          <p className="c-sub">
            <T hi="10 page, phone ke size ke. Course ka har lesson aisa hi hai." en="10 pages, sized for your phone. Every lesson in the course follows this format." />
          </p>
          <div className="d-actions r-dl">
            <a className="d-btn primary" href={`${files}/${sample.file}-english.pdf`} target="_blank">
              English PDF
            </a>
            <a className="d-btn" href={`${files}/${sample.file}-hinglish.pdf`} target="_blank">
              Hinglish PDF
            </a>
          </div>
          <div className="r-peek" tabIndex={0} role="group" aria-label="Sample pages">
            {sample.peek.map((p) => (
              <figure key={p.page}>
                {(["en", "hi"] as const).map((l) => (
                  <Image key={l} data-l={l} src={`${files}/${sample.file}-${l}-${p.page}.webp`} alt={`Sample lesson, page ${p.page}`} width={390} height={760} sizes="(max-width: 600px) 72vw, 330px" />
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
              {get.map(([hi, en]) => (
                <li key={en}>
                  <T hi={hi} en={en} />
                </li>
              ))}
            </ul>
          </div>
          <div className="c-buy">
            <p className="c-price">
              ₹{buy.price}
              <small>
                <T hi="ek baar" en="one time" />
              </small>
            </p>
            {buy.next && (
              <p className="r-wait-sub">
                <T
                  hi={`Pehle ${buy.next.after} logon ke liye. Uske baad ₹${buy.next.price}.`}
                  en={`For the first ${buy.next.after} buyers. After that it’s ₹${buy.next.price}.`}
                />
              </p>
            )}
            {buy.url ? (
              <a className="d-btn primary" href={buy.url} target="_blank" rel="noreferrer">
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
          {faq.map((f) => (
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
