import Link from "next/link";
import { Nav } from "@/components/Nav";
import { OpenJobs } from "@/components/OpenJobs";
import { Footer } from "@/components/Sections";
import { SiteSearch, type SearchItem } from "@/components/SiteSearch";
import { getNotes, getProjects, noteHref, type Note } from "@/lib/content";
import { TOPICS } from "@/lib/interview";
import { DRIVES, EXPERIENCED, FRESHER, isClosed } from "@/lib/jobs";
import { INSTAGRAM, YOUTUBE } from "@/lib/links";
import { cleanTitle, isListed, TOPIC_NAME, topicOf, type TopicId } from "@/lib/topics";
import { T } from "@/components/T";
import { TOOLS } from "@/lib/tools";
import { liveViz } from "@/lib/viz/registry";
import "./docs.css";
import "./home.css";

export default function Home() {
  const now = Date.now();
  const notes = getNotes().filter(isListed);
  const projects = getProjects();
  const viz = liveViz();
  const jobs = [...DRIVES, ...FRESHER, ...EXPERIENCED].filter((j) => !isClosed(j, now));
  const inTopic = (t: TopicId) => notes.filter((n) => topicOf(n) === t);
  const roadmaps = notes.filter((n) => n.series === "roadmaps");
  const questions = TOPICS.reduce((s, t) => s + t.questions.length, 0);

  // Career first, then learning topics. DSA is one card of eight.
  const cards = [
    { href: "/interview", name: "Interview prep", text: <T hi={`${TOPICS.map((t) => t.name).join(", ")}. Easy se hard.`} en={`${TOPICS.map((t) => t.name).join(", ")}. Easy to hard.`} />, n: `${questions} questions` },
    { href: "/r/jobs", name: "Jobs", text: <T hi="Fresher aur experienced, official apply links." en="Fresher and experienced, official apply links." />, n: `${jobs.length} open` },
    { href: "/learn/ai-ml", name: "AI / ML", text: <T hi="Zero se apna PDF chatbot banane tak." en="From zero to your own PDF chatbot." />, n: `${inTopic("ai-ml").length} notes` },
    { href: "/learn/backend", name: "Backend", text: <T hi="Secrets, errors, logging, login." en="Secrets, errors, logging, login." />, n: `${inTopic("backend").length} notes` },
    { href: "/learn/dsa", name: "DSA", text: <T hi="Recursion, graphs, DP. Chalte hue dekho." en="Recursion, graphs, DP. Watch them run." />, n: `${inTopic("dsa").length} notes, ${viz.length} visualizers` },
    { href: "/projects", name: "Projects", text: <T hi="Starter code ready. Core logic tum likho." en="Starter code ready. You write the core logic." />, n: `${projects.length} projects` },
    { href: "/roadmaps", name: "Roadmaps", text: <T hi="Ek role, ek page: kya seekhna, kis order mein." en="One role, one page: what to learn, in what order." />, n: `${roadmaps.length} roles live` },
    { href: "/tools", name: "Tools", text: <T hi="Hamare banaye free apps aur tools." en="Free apps and tools we built." />, n: `${TOOLS.length} tools` },
  ];

  // Newest item of each section, so no single topic can fill the list.
  const newestNote = (t: TopicId): Note | undefined => inTopic(t).sort((a, b) => b.order - a.order)[0];
  const newestProject = projects.filter((p) => !TOOLS.some((t) => t.project === p.slug)).sort((a, b) => b.ep - a.ep)[0];
  const latest = [
    TOPICS[0] && { k: "Interview", t: `${TOPICS[0].name} interview questions`, href: `/interview/${TOPICS[0].slug}` },
    ...(["ai-ml", "backend", "dsa"] as const).map((t) => {
      const n = newestNote(t);
      return n && { k: TOPIC_NAME[t], t: cleanTitle(n.title), href: noteHref(n) };
    }),
    newestProject && { k: "Project", t: newestProject.title, href: `/projects/${newestProject.slug}` },
    TOOLS[0] && { k: "Tool", t: TOOLS[0].name, href: TOOLS[0].href },
  ].filter((x) => !!x);

  const search: SearchItem[] = [
    ...TOPICS.map((t) => ({ t: `${t.name} interview questions`, href: `/interview/${t.slug}`, k: "Interview" })),
    ...notes.map((n) => ({ t: cleanTitle(n.title), href: noteHref(n), k: n.series === "roadmaps" ? "Roadmap" : TOPIC_NAME[topicOf(n)], x: `${n.series} notes ${n.keyword}` })),
    ...TOOLS.map((t) => ({ t: t.name, href: t.href, k: "Tool", x: `${t.kind} ${t.what}` })),
    ...projects.filter((p) => !TOOLS.some((t) => t.project === p.slug)).map((p) => ({ t: p.title, href: `/projects/${p.slug}`, k: "Project", x: p.concept })),
    ...viz.map((v) => ({ t: v.title, href: `/visualize/${v.slug}`, k: "Visualizer", x: "dsa" })),
    ...jobs.map((j) => ({ t: `${j.company} · ${j.role}`, href: "/r/jobs", k: "Job", x: j.where })),
  ];

  return (
    <>
      <Nav />
      <main className="d-page">
        <section className="h-top">
          <h1 className="h-title">
            <T hi="Coding se job tak, simple Hinglish mein." en="From coding to your first job, explained simply." />
          </h1>
          <p className="d-lead">
            <T
              hi="Interview prep, IT jobs, AI, backend, DSA aur projects. Reel mein dekha, yahan poora samjho."
              en="Interview prep, IT jobs, AI, backend, DSA and projects. Saw it in a reel? Learn it fully here."
            />
          </p>
          <SiteSearch items={search} />
          <div className="d-actions">
            <Link className="d-btn primary" href="/notes">
              <T hi="Seekhna shuru karo" en="Start learning" />
            </Link>
            <Link className="d-btn" href="/r/jobs">
              <T hi="Jobs dekho" en="See jobs" />
            </Link>
          </div>
        </section>

        <section className="h-section" aria-label="Sections">
          <div className="h-cards">
            {cards.map((c) => (
              <Link key={c.href} href={c.href} className="h-card">
                <b>{c.name}</b>
                <span>{c.text}</span>
                <small>{c.n}</small>
              </Link>
            ))}
          </div>
        </section>

        <div className="h-section h-two">
          <section>
            <h2 className="h-h2">Latest</h2>
            <ul className="d-list">
              {latest.map((l) => (
                <li key={l.href}>
                  <Link className="h-item" href={l.href}>
                    <span className="d-row-title">{l.t}</span>
                    <span className="d-roll">{l.k}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="h-h2">
              <T hi="Fresher jobs, abhi open" en="Fresher jobs, open now" />
            </h2>
            <OpenJobs jobs={[...DRIVES.filter((j) => j.lastDate), ...FRESHER]} builtAt={now} />
            <Link className="h-more" href="/r/jobs">
              <T hi="Saare jobs dekho" en="See all jobs" />
            </Link>
          </section>
        </div>

        <section className="h-section d-box">
          <h2>
            <T hi="Roz naye reels" en="New reels every day" />
          </h2>
          <p>
            <T
              hi="DSA ek account pe, AI, backend aur jobs dusre pe. Dono YouTube pe bhi hain."
              en="DSA on one account; AI, backend and jobs on the other. Both are on YouTube too."
            />
          </p>
          <div className="d-actions">
            <a className="d-btn" href={INSTAGRAM.confuse_coder} target="_blank" rel="noreferrer">
              @confuse__coder
            </a>
            <a className="d-btn" href={INSTAGRAM["confuse_coder.dev"]} target="_blank" rel="noreferrer">
              @confuse__coder.dev
            </a>
            <a className="d-btn" href={YOUTUBE} target="_blank" rel="noreferrer">
              YouTube
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
