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
    { href: "/interview", name: "Interview prep", text: `${TOPICS.map((t) => t.name).join(", ")}. Easy se hard.`, n: `${questions} questions` },
    { href: "/r/jobs", name: "Jobs", text: "Fresher aur experienced, official apply links.", n: `${jobs.length} open` },
    { href: "/learn/ai-ml", name: "AI / ML", text: "Zero se apna PDF chatbot banane tak.", n: `${inTopic("ai-ml").length} notes` },
    { href: "/learn/backend", name: "Backend", text: "Secrets, errors, logging, login.", n: `${inTopic("backend").length} notes` },
    { href: "/learn/dsa", name: "DSA", text: "Recursion, graphs, DP. Chalte hue dekho.", n: `${inTopic("dsa").length} notes, ${viz.length} visualizers` },
    { href: "/projects", name: "Projects", text: "Starter code ready. Core logic tum likho.", n: `${projects.length} projects` },
    { href: "/roadmaps", name: "Roadmaps", text: "Ek role, ek page: kya seekhna, kis order mein.", n: `${roadmaps.length} roles live` },
    { href: "/tools", name: "Tools", text: "Hamare banaye free apps aur tools.", n: `${TOOLS.length} tools` },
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
          <h1 className="h-title">Coding se job tak, simple Hinglish mein.</h1>
          <p className="d-lead">Interview prep, IT jobs, AI, backend, DSA aur projects. Reel mein dekha, yahan poora samjho.</p>
          <SiteSearch items={search} />
          <div className="d-actions">
            <Link className="d-btn primary" href="/notes">
              Start learning
            </Link>
            <Link className="d-btn" href="/r/jobs">
              See jobs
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
            <h2 className="h-h2">Fresher jobs, abhi open</h2>
            <OpenJobs jobs={[...DRIVES.filter((j) => j.lastDate), ...FRESHER]} builtAt={now} />
            <Link className="h-more" href="/r/jobs">
              Saare jobs dekho
            </Link>
          </section>
        </div>

        <section className="h-section d-box">
          <h2>Roz naye reels</h2>
          <p>DSA ek account pe, AI, backend aur jobs dusre pe. Dono YouTube pe bhi hain.</p>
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
