"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SHOW_COURSES } from "@/lib/courses";
import { LangSwitch } from "./LangSwitch";

const LINKS: { href: string; label: string; also?: string[] }[] = [
  { href: "/notes", label: "Learn", also: ["/learn"] },
  { href: "/interview", label: "Interview", also: ["/courses/fresher-software-engineer"] },
  ...(SHOW_COURSES ? [{ href: "/courses", label: "Courses" }] : []),
  { href: "/r/jobs", label: "Jobs" },
  { href: "/projects", label: "Projects" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/tools", label: "Tools", also: ["/visualize"] },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const here = (l: (typeof LINKS)[number]) =>
    !(l.href === "/courses" && path.startsWith("/courses/fresher")) &&
    [l.href, ...(l.also ?? [])].some(
      (p) => path === p || path.startsWith(p + "/"),
    );

  return (
    <header className={`nav ${open ? "open" : ""}`}>
      <div className="nav-in">
        <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
          <Image src="/brand/cc.jpg" alt="" width={30} height={30} />
          Confuse Coder
        </Link>
        <nav className="nav-links" id="nav-links" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={here(l) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="nav-end">
          <LangSwitch />
          <button
            className="nav-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <style>{`
        .nav{position:fixed;inset:0 0 auto;z-index:50;background:var(--bg);border-bottom:1px solid var(--line)}
        .nav-in{width:min(1080px,100% - 32px);margin-inline:auto;min-height:60px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
        .nav-logo{margin-right:auto}
        .nav-logo{display:flex;align-items:center;gap:10px;color:var(--fg);text-decoration:none;font-weight:700;font-size:16px;white-space:nowrap}
        .nav-logo img{border-radius:50%;object-fit:cover}
        .nav-links{display:flex;gap:4px}
        .nav-links a{padding:8px 12px;border-radius:8px;color:var(--muted);text-decoration:none;font-size:15px}
        .nav-links a:hover,.nav-links a[aria-current]{color:var(--fg)}
        .nav-links a[aria-current]{font-weight:600}
        .nav-links a:focus-visible,.nav-logo:focus-visible,.nav-burger:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
        .nav-end{display:flex;align-items:center;gap:8px}
        .nav-burger{display:none}
        @media (max-width:900px){
          .nav-burger{all:unset;cursor:pointer;display:grid;place-content:center;gap:6px;width:44px;height:44px;margin-right:-10px}
          .nav-burger span{display:block;width:20px;height:2px;border-radius:2px;background:var(--fg);transition:transform .2s}
          .nav.open .nav-burger span:first-child{transform:translateY(4px) rotate(45deg)}
          .nav.open .nav-burger span:last-child{transform:translateY(-4px) rotate(-45deg)}
          .nav-links{display:none;order:9;width:100%;flex-direction:column;gap:0;padding:4px 0 12px;border-top:1px solid var(--line)}
          .nav.open .nav-links{display:flex}
          .nav-links a{padding:13px 0;font-size:17px;color:var(--fg)}
        }
      `}</style>
    </header>
  );
}
