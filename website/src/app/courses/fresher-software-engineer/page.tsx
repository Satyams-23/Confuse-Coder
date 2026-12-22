import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { getNotes, noteHref } from "@/lib/content";
import { TOPICS } from "@/lib/interview";
import "../../docs.css";
import "../course.css";

export const metadata: Metadata = {
  title: "Fresher Software Engineer interview course · Confuse Coder",
  description: "14-day interview course: understand your own project, OOP, SQL, DBMS, OS, Networks, 'why?' answers and a mock interview.",
};

/** Topmate product page of the Project Defence Kit. null until the product is live: the button then says "coming soon". */
const KIT_URL: string | null = null;
const KIT_PRICE = 199;

type Kind = "Notes" | "Sawaal" | "Prompt" | "Practice";
const KIND_EN: Record<Kind, string> = { Notes: "Notes", Sawaal: "Questions", Prompt: "Prompt", Practice: "Practice" };
/** No href = not on the site yet. kit = part of the paid Project Defence Kit. */
type Lesson = { hi: string; en: string; kind: Kind; href?: string | null; kit?: boolean };
type Module = { from: number; to: number; hi: string; en: string; lessons: Lesson[] };

/** Interview topics link themselves once they go live. */
const topic = (slug: string, part: "concepts" | "questions"): string | null => {
  const t = TOPICS.find((x) => x.slug === slug);
  if (!t) return null;
  return part === "concepts" ? (t.concepts ? `/interview/${slug}#concepts` : null) : `/interview/${slug}`;
};

const LEARN: [string, string][] = [
  ["Apna project 1 minute aur 3 minute mein samjhana", "Explain your project in 1 minute and in 3 minutes"],
  ["Har tech choice ka “kyun?” batana", "Give the “why?” behind every tech choice"],
  ["OOP, SQL aur DBMS ke common interview sawaal", "Common OOP, SQL and DBMS interview questions"],
  ["OS aur Networks ke basics, bina ratta", "OS and Networks basics, without rote learning"],
  ["Apne project ka ek real bug dhoondh kar fix karna", "Find and fix a real bug in your own project"],
  ["Mock interview dekar apni kamzori pakadna", "Take a mock interview and catch your weak spots"],
];

const KIT: [string, string][] = [
  ["4 prompts jo tumhara code padh kar sawaal banate hain", "4 prompts that read your code and build your questions"],
  ["50 “kyun?” sawaal: 30 second ka jawab, follow-up aur galat jawab", "50 “why?” questions: a 30-second answer, the follow-up and the wrong answer"],
  ["Ek real project par poora worked example, 3 real bugs ke saath", "A full worked example on a real project, with 3 real bugs"],
  ["30 SQL queries line by line + 40 quick answers", "30 SQL queries line by line + 40 quick answers"],
  ["HR ke 15 jawab aur resume mein project likhne ka formula", "15 HR answers and a formula for the project line on your resume"],
  ["Interview se pehli raat ki ek page revision sheet", "A one-page revision sheet for the night before"],
];

const Li = ({ hi, en }: { hi: ReactNode; en: ReactNode }) => (
  <li>
    <T hi={hi} en={en} />
  </li>
);

const Lock = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export default function FresherCourse() {
  const note = getNotes().find((n) => n.slug === "43_explain_your_project");
  const start = note ? noteHref(note) : "/interview";

  const MODULES: Module[] = [
    {
      from: 1,
      to: 3,
      hi: "Apna project samjho",
      en: "Understand your project",
      lessons: [
        { hi: "Interviewer project mein kya dekhta hai", en: "What the interviewer looks for in a project", kind: "Notes", href: start },
        { hi: "Ek prompt se apna code samjho", en: "Understand your code with one prompt", kind: "Prompt", href: start },
        { hi: "Ek real project ke 10 sawaal aur jawab", en: "10 questions and answers on a real project", kind: "Sawaal", href: start },
        { hi: "1 minute aur 3 minute ka jawab banao", en: "Build your 1-minute and 3-minute answer", kind: "Prompt", kit: true },
        { hi: "Phone par record karo, phir sudhaaro", en: "Record it on your phone, then improve it", kind: "Practice" },
      ],
    },
    {
      from: 4,
      to: 5,
      hi: "OOP aur apni language",
      en: "OOP and your language",
      lessons: [
        { hi: "OOP ke 100 concepts", en: "100 OOP concepts", kind: "Notes", href: topic("oop", "concepts") },
        { hi: "OOP ke 25 sawaal, easy se hard", en: "25 OOP questions, easy to hard", kind: "Sawaal", href: topic("oop", "questions") },
        { hi: "Java ke core sawaal", en: "Core Java questions", kind: "Sawaal" },
        { hi: "Python ke core sawaal", en: "Core Python questions", kind: "Sawaal" },
      ],
    },
    {
      from: 6,
      to: 8,
      hi: "SQL aur DBMS",
      en: "SQL and DBMS",
      lessons: [
        { hi: "SQL ke 100 concepts", en: "100 SQL concepts", kind: "Notes", href: topic("sql", "concepts") },
        { hi: "SQL ke 25 sawaal, real tables par", en: "25 SQL questions on real tables", kind: "Sawaal", href: topic("sql", "questions") },
        { hi: "DBMS ke 100 concepts", en: "100 DBMS concepts", kind: "Notes", href: topic("dbms", "concepts") },
        { hi: "DBMS ke 25 sawaal", en: "25 DBMS questions", kind: "Sawaal", href: topic("dbms", "questions") },
        { hi: "30 SQL queries, line by line", en: "30 SQL queries, line by line", kind: "Practice", kit: true },
      ],
    },
    {
      from: 9,
      to: 10,
      hi: "OS aur Networks",
      en: "OS and Networks",
      lessons: [
        { hi: "OS ke 100 concepts", en: "100 OS concepts", kind: "Notes", href: topic("os", "concepts") },
        { hi: "OS ke 25 sawaal", en: "25 OS questions", kind: "Sawaal", href: topic("os", "questions") },
        { hi: "Networks ke 100 concepts", en: "100 Networks concepts", kind: "Notes", href: topic("networks", "concepts") },
        { hi: "Networks ke 25 sawaal", en: "25 Networks questions", kind: "Sawaal", href: topic("networks", "questions") },
      ],
    },
    {
      from: 11,
      to: 12,
      hi: "“Kyun?” ke jawab",
      en: "Answering “why?”",
      lessons: [
        { hi: "Tech choice aur data: 18 sawaal", en: "Tech choices and data: 18 questions", kind: "Sawaal", kit: true },
        { hi: "Jab kuch toot jaaye: 10 sawaal", en: "When something breaks: 10 questions", kind: "Sawaal", kit: true },
        { hi: "Security aur scale: 12 sawaal", en: "Security and scale: 12 questions", kind: "Sawaal", kit: true },
        { hi: "Testing aur tumhara apna hissa: 10 sawaal", en: "Testing and your own part: 10 questions", kind: "Sawaal", kit: true },
        { hi: "Apne project ki ek kami khud theek karo", en: "Fix one weakness in your project yourself", kind: "Prompt", kit: true },
      ],
    },
    {
      from: 13,
      to: 14,
      hi: "Mock interview aur revision",
      en: "Mock interview and revision",
      lessons: [
        { hi: "AI ke saath mock interview, har jawab par score", en: "Mock interview with AI, a score for every answer", kind: "Prompt", kit: true },
        { hi: "HR ke 15 sawaal", en: "15 HR questions", kind: "Sawaal", kit: true },
        { hi: "Resume mein project kaise likhein", en: "How to write your project on your resume", kind: "Notes", kit: true },
        { hi: "Ek page ki revision sheet", en: "One-page revision sheet", kind: "Notes", kit: true },
      ],
    },
  ];

  const lessons = MODULES.reduce((n, m) => n + m.lessons.length, 0);
  const days = Array.from({ length: 14 }, (_, i) => i + 1);
  const modOf = (d: number) => MODULES.findIndex((m) => d >= m.from && d <= m.to);

  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/interview">Interview</Link> / <span>Fresher Software Engineer</span>
        </nav>

        {/* hero: text + interview pass */}
        <section className="c-hero">
          <div>
            <p className="c-kicker">
              <T hi="Interview course · 14 din" en="Interview course · 14 days" />
            </p>
            <h1 className="c-title">
              <T
                hi={
                  <>
                    &ldquo;Apne project ke baare mein batao.&rdquo; <em>Is sawaal se mat daro.</em>
                  </>
                }
                en={
                  <>
                    &ldquo;Tell me about your project.&rdquo; <em>Stop fearing this question.</em>
                  </>
                }
              />
            </h1>
            <p className="d-lead">
              <T
                hi={<>Fresher Software Engineer ke liye 14 din ka plan: apna project, basics aur har &ldquo;kyun?&rdquo; ka jawab.</>}
                en={<>A 14-day plan for Fresher Software Engineers: your project, the basics and an answer to every &ldquo;why?&rdquo;.</>}
              />
            </p>
            <div className="d-actions">
              <Link className="d-btn primary" href={start}>
                <T hi="Day 1 shuru karo" en="Start Day 1" />
              </Link>
              <a className="d-btn" href="#content">
                <T hi="Poora syllabus" en="Full syllabus" />
              </a>
            </div>
          </div>

          <div className="c-pass" aria-label="Course details">
            <div className="c-pass-top">
              <span>Confuse Coder</span>
              <span>Interview pass</span>
            </div>
            <dl className="c-pass-body">
              <div className="wide">
                <dt>Role</dt>
                <dd>Fresher Software Engineer</dd>
              </div>
              <div>
                <dt>
                  <T hi="Samay" en="Duration" />
                </dt>
                <dd>
                  <T hi="14 din" en="14 days" />
                </dd>
              </div>
              <div>
                <dt>Modules</dt>
                <dd>{MODULES.length}</dd>
              </div>
              <div>
                <dt>Lessons</dt>
                <dd>{lessons}</dd>
              </div>
              <div>
                <dt>
                  <T hi="Bhasha" en="Language" />
                </dt>
                <dd>
                  <T hi="Hinglish" en="English" />
                </dd>
              </div>
              <div className="wide">
                <dt>
                  <T hi="Aakhri din" en="Last day" />
                </dt>
                <dd>Mock interview + revision</dd>
              </div>
              <div className="wide">
                <a className="c-pass-kit" href="#kit">
                  <span>
                    <Lock /> Project Defence Kit
                  </span>
                  <b>₹{KIT_PRICE} →</b>
                </a>
              </div>
            </dl>
            <div className="c-pass-tear" aria-hidden />
            <div className="c-pass-foot">
              <span className="c-code" aria-hidden />
              <span>FSE-14</span>
            </div>
          </div>
        </section>

        {/* 14 days at a glance */}
        <section className="c-block">
          <h2 className="c-h2">
            <T hi="14 din, ek nazar mein" en="14 days at a glance" />
          </h2>
          <ol className="c-days">
            {days.map((d) => {
              const m = modOf(d);
              const first = d === MODULES[m].from;
              return (
                <li key={d} className={`m${m + 1}`}>
                  <a href={`#m${m + 1}`} aria-label={`Day ${d}`}>
                    <b>{d}</b>
                    {first && (
                      <span>
                        <T hi={MODULES[m].hi} en={MODULES[m].en} />
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="c-block c-learn">
          <h2 className="c-h2">
            <T hi="Is course mein kya seekhoge" en="What you'll learn" />
          </h2>
          <ul>
            {LEARN.map(([hi, en]) => (
              <Li key={en} hi={hi} en={en} />
            ))}
          </ul>
        </section>

        {/* syllabus */}
        <section className="c-block" id="content">
          <h2 className="c-h2">Syllabus</h2>
          <p className="c-sub">
            {MODULES.length} modules · {lessons} lessons ·{" "}
            <span className="c-kit-tag">
              <Lock /> Kit
            </span>{" "}
            <T hi="wale lessons Project Defence Kit mein hain" en="lessons are in the Project Defence Kit" />
          </p>
          <div className="c-modules">
            {MODULES.map((m, i) => (
              <details key={m.en} id={`m${i + 1}`} open={i === 0}>
                <summary>
                  <span className="c-mod-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="c-mod-t">
                    <T hi={m.hi} en={m.en} />
                    <small>
                      Day {m.from}-{m.to} · {m.lessons.length} lessons
                    </small>
                  </span>
                </summary>
                <ol>
                  {m.lessons.map((l) => (
                    <li key={l.en}>
                      <span className={`c-kind k-${l.kind.toLowerCase()}`}>
                        <T hi={l.kind} en={KIND_EN[l.kind]} />
                      </span>
                      {l.href ? (
                        <Link href={l.href}>
                          <T hi={l.hi} en={l.en} />
                        </Link>
                      ) : (
                        <span className="c-off">
                          <T hi={l.hi} en={l.en} />
                        </span>
                      )}
                      {l.kit ? (
                        <a className="c-kit-tag" href="#kit">
                          <Lock /> Kit
                        </a>
                      ) : (
                        !l.href && (
                          <small className="c-soon">
                            <T hi="Jald aa raha hai" en="Coming soon" />
                          </small>
                        )
                      )}
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </section>

        <section className="c-block">
          <h2 className="c-h2">
            <T hi="14 din baad tumhara jawab" en="Your answer after 14 days" />
          </h2>
          <div className="c-two">
            <p className="c-say">
              <small>Day 1</small>
              <T
                hi={<>&ldquo;Sir, React se ek app banayi hai. Login hai, dashboard hai&hellip; bas.&rdquo;</>}
                en={<>&ldquo;Sir, I made an app in React. It has a login, a dashboard&hellip; that&rsquo;s it.&rdquo;</>}
              />
            </p>
            <p className="c-say good">
              <small>Day 14</small>
              <T
                hi={
                  <>
                    &ldquo;Meri app videos mein Hinglish subtitles lagati hai. Video phone par hi rehti hai, server ko sirf sound jaata hai. Sabse mushkil
                    tha jab beech mein internet chala jaata&hellip;&rdquo;
                  </>
                }
                en={
                  <>
                    &ldquo;My app adds Hinglish subtitles to videos. The video stays on the phone; only the sound goes to the server. The hardest part was
                    when the internet dropped in the middle&hellip;&rdquo;
                  </>
                }
              />
            </p>
          </div>
        </section>

        {/* the kit: the one place a price appears */}
        <section className="c-block c-kit" id="kit">
          <div>
            <p className="c-kicker">Project Defence Kit</p>
            <h2>
              <T hi="Tumhare apne project ke liye taiyaari" en="Preparation built around your own project" />
            </h2>
            <p className="c-kit-lead">
              <T
                hi="Course ke lessons sabke liye khule hain. Kit unke upar hai: ye tumhara code padh kar tumhare project ke sawaal aur jawab banata hai."
                en="The course lessons are open to everyone. The kit goes further: it reads your code and builds the questions and answers for your project."
              />
            </p>
            <ul className="c-ticks">
              {KIT.map(([hi, en]) => (
                <Li key={en} hi={hi} en={en} />
              ))}
            </ul>
          </div>
          <div className="c-buy">
            <p className="c-price">
              ₹{KIT_PRICE}
              <small>
                <T hi="ek baar" en="one time" />
              </small>
            </p>
            {KIT_URL ? (
              <a className="d-btn primary" href={KIT_URL} target="_blank" rel="noreferrer">
                <T hi="Kit lo" en="Get the kit" />
              </a>
            ) : (
              <span className="d-btn primary c-wait" aria-disabled="true">
                <T hi="Jald aa raha hai" en="Coming soon" />
              </span>
            )}
            <ul className="c-buy-notes">
              <Li hi="Payment Topmate par, UPI ya card" en="Pay on Topmate, by UPI or card" />
              <Li hi="ZIP turant email par" en="ZIP arrives by email right away" />
              <Li hi="ChatGPT, Claude ya Cursor, kisi ke saath chalta hai" en="Works with ChatGPT, Claude or Cursor" />
            </ul>
          </div>
        </section>

        <section className="c-block c-faq">
          <h2 className="c-h2">
            <T hi="Sawaal" en="FAQ" />
          </h2>
          <details>
            <summary>
              <T hi="Kya isse job pakki ho jaayegi?" en="Will this guarantee me a job?" />
            </summary>
            <p>
              <T
                hi="Nahi. Koi course ye wada nahi kar sakta. Ye tumhe taiyaari ka saaf raasta deta hai. Interview mein sawaal alag bhi ho sakte hain."
                en="No. No course can promise that. This gives you a clear way to prepare. The questions in your interview may be different."
              />
            </p>
          </details>
          <details>
            <summary>
              <T hi="Kit ke bina course kar sakte hain?" en="Can I do the course without the kit?" />
            </summary>
            <p>
              <T
                hi="Haan. Notes, concepts aur sawaal sabke liye khule hain. Kit tab lo jab apne project par taiyaar sawaal aur mock interview chahiye."
                en="Yes. The notes, concepts and questions are open to everyone. Get the kit when you want ready questions on your own project and a mock interview."
              />
            </p>
          </details>
          <details>
            <summary>
              <T hi="Mera project AI se bana hai. Chalega?" en="My project was built with AI. Is that okay?" />
            </summary>
            <p>
              <T
                hi="Haan. Course sikhata hai ki use sach mein kaise samjho, aur interview mein imaandaari se kaise batao ki tumne kya decide kiya aur kya test kiya."
                en="Yes. The course shows you how to truly understand it, and how to say honestly in the interview what you decided and what you tested."
              />
            </p>
          </details>
          <details>
            <summary>
              <T hi="Roz kitna time chahiye?" en="How much time do I need each day?" />
            </summary>
            <p>
              <T
                hi="Roz 1-2 ghante. Uske upar DSA ke 2 easy sawaal roz alag se karo."
                en="1-2 hours a day. On top of that, solve 2 easy DSA problems daily."
              />
            </p>
          </details>
        </section>
      </main>
      <Footer />
    </>
  );
}
