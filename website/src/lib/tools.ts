/** Apps and tools we built ourselves, shown on /tools. Newest first.
    New tool = one entry here, once anyone can use it (no invite-only or unfinished ones). Other people's tools don't go here. */
export type Tool = {
  name: string;
  kind: string; // "Web app", "Claude Code skill", "Desktop app"…
  what: string;
  href: string; // page on this site, or the app's own URL
  cta: string;
  /** Project/ slug when it also has a project page */
  project?: string;
};

export const TOOLS: Tool[] = [
  {
    name: "Messy Take",
    kind: "Claude Code skill",
    what: "Ruk-ruk ke, galtiyon ke saath video record karo. Ye galat takes aur lambe pause hata ke captions wali vertical reel bana deta hai.",
    href: "/projects/36_messy_take",
    cta: "Install guide",
    project: "36_messy_take",
  },
  {
    name: "DSA Visualizers",
    kind: "Web app",
    what: "Algorithm ko step by step chala ke dekho: apna input do, chalti hui line aur har variable live. Kuch install nahi karna.",
    href: "/visualize",
    cta: "Open",
  },
  {
    name: "Lyric Visualizer",
    kind: "Claude Code skill",
    what: "Gaana aur uske lyrics do, animated vertical lyric video milega. Hindi bhi chalti hai.",
    href: "/projects/18_lyric_visualizer",
    cta: "Install guide",
    project: "18_lyric_visualizer",
  },
];
