import Link from "next/link";
import { INSTAGRAM, YOUTUBE } from "@/lib/links";
import { T } from "./T";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <div className="foot-brand">Confuse Coder</div>
          <p className="foot-small">
            <T hi="Coding se job tak, simple Hinglish mein." en="From coding to your first job, explained simply." />
          </p>
        </div>
        <div>
          <h4>Learn</h4>
          <Link href="/learn/ai-ml">AI / ML</Link>
          <Link href="/learn/backend">Backend</Link>
          <Link href="/learn/dsa">DSA</Link>
          <Link href="/notes">All notes</Link>
        </div>
        <div>
          <h4>Career &amp; build</h4>
          <Link href="/interview">Interview prep</Link>
          <Link href="/r/jobs">Jobs</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/roadmaps">Roadmaps</Link>
          <Link href="/tools">Tools</Link>
        </div>
        <div>
          <h4>Follow</h4>
          <a href={INSTAGRAM.confuse_coder} target="_blank" rel="noreferrer">
            @confuse__coder
          </a>
          <a href={INSTAGRAM["confuse_coder.dev"]} target="_blank" rel="noreferrer">
            @confuse__coder.dev
          </a>
          <a href={YOUTUBE} target="_blank" rel="noreferrer">
            YouTube
          </a>
        </div>
      </div>
      <div className="wrap foot-bottom">© {new Date().getFullYear()} Confuse Coder</div>
      <style>{`
        .foot{border-top:1px solid var(--line);padding-top:48px}
        .foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1.2fr;gap:32px}
        .foot-brand{font-weight:700;font-size:18px}
        .foot-small{color:var(--muted);font-size:14px;margin:8px 0 0}
        .foot h4{font-size:13px;color:var(--muted);font-weight:500;margin:0 0 8px}
        .foot a{display:block;width:fit-content;color:var(--fg);text-decoration:none;font-size:15px;padding:5px 0;overflow-wrap:anywhere}
        .foot a:hover{color:var(--accent)}
        .foot-bottom{margin-top:40px;padding:18px 0 26px;font-size:13px;color:var(--muted);border-top:1px solid var(--line)}
        @media (max-width:700px){.foot-grid{grid-template-columns:1fr 1fr}.foot-grid>div:first-child{grid-column:1/-1}}
      `}</style>
    </footer>
  );
}
