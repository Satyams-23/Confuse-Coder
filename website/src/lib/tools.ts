/** Apps and tools we built ourselves, shown on /tools. Newest first.
    New tool = one entry here, once anyone can use it (no invite-only or unfinished ones). Other people's tools don't go here. */
export type Tool = {
  name: string;
  kind: string; // "Web app", "Claude Code skill", "Desktop app"…
  what: string;
  whatEn: string;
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
    whatEn: "Record a video with stops and mistakes. It cuts the bad takes and long pauses and gives you a vertical reel with captions.",
    href: "/projects/36_messy_take",
    cta: "Install guide",
    project: "36_messy_take",
  },
  {
    name: "DSA Visualizers",
    kind: "Web app",
    what: "Algorithm ko step by step chala ke dekho: apna input do, chalti hui line aur har variable live. Kuch install nahi karna.",
    whatEn: "Run an algorithm step by step: give your own input and watch the current line and every variable live. Nothing to install.",
    href: "/visualize",
    cta: "Open",
  },
  {
    name: "Lyric Visualizer",
    kind: "Claude Code skill",
    what: "Gaana aur uske lyrics do, animated vertical lyric video milega. Hindi bhi chalti hai.",
    whatEn: "Give a song and its lyrics, get an animated vertical lyric video. Hindi works too.",
    href: "/projects/18_lyric_visualizer",
    cta: "Install guide",
    project: "18_lyric_visualizer",
  },
];
