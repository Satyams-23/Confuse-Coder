import type { Note } from "./content";

/** The site's learning topics. DSA is one of them, not the whole site. No fs here, so client components can use it.
    "news" = reel notes that go out of date (news, offers that ended, tool reviews). They are never listed or
    searchable, but their page stays up because DM links point to it. */
export type TopicId = "dsa" | "ai-ml" | "backend" | "career" | "news";

export const TOPIC_NAME: Record<TopicId, string> = {
  dsa: "DSA",
  "ai-ml": "AI / ML",
  backend: "Backend",
  career: "Career",
  news: "News",
};

/** Boxes on /notes and lists on /learn/<topic>, in display order. */
export const GROUPS: { name: string; topic: TopicId }[] = [
  { name: "AI / ML", topic: "ai-ml" },
  { name: "Use AI better", topic: "ai-ml" },
  { name: "Backend", topic: "backend" },
  { name: "Systems & security", topic: "backend" },
  { name: "Recursion", topic: "dsa" },
  { name: "Graphs", topic: "dsa" },
  { name: "Dynamic Programming", topic: "dsa" },
  { name: "Interview crash plan", topic: "dsa" },
  { name: "Career Roadmaps", topic: "career" },
  { name: "Portfolio Projects", topic: "career" },
  { name: "Exams & student offers", topic: "career" },
];

/** Season folder -> group. */
const SEASON_GROUP: Record<string, string> = {
  "confuse_coder/": "Recursion",
  "confuse_coder/graphs": "Graphs",
  "confuse_coder/dp": "Dynamic Programming",
  "confuse_coder.dev/aiml": "AI / ML",
  "confuse_coder.dev/backend": "Backend",
  "confuse_coder.dev/roadmaps": "Career Roadmaps",
  "confuse_coder.dev/projects": "Portfolio Projects",
};

/** One-off .dev reels (no season folder) that stay useful. A one-off that is NOT here counts as news and is hidden:
    add a line when a new reel teaches something that will still be true next year. */
const GUIDES: Record<string, string> = {
  "01_redis_seat_lock": "Systems & security",
  "02_vpn": "Systems & security",
  "04_data_leak_chain": "Systems & security",
  "30_vibe_app_security_audit": "Systems & security",
  "05_free_ai_vscode": "Use AI better",
  "09_claude_motion_graphics": "Use AI better",
  "14_insta_mcp": "Use AI better",
  "25_claude_code_creator_tips": "Use AI better",
  "32_long_chats_chatgpt": "Use AI better",
  "31_dsa_in_5_days": "Interview crash plan",
  "27_tcs_ion_nqt_december": "Exams & student offers", // test 25 Dec 2026: remove after that
  "33_google_ai_student_offer": "Exams & student offers", // ends 31 Dec 2026: remove after that
  "42_github_student_pack": "Exams & student offers",
  "45_google_ai_studio_10_free_apps": "Use AI better",
};

type NoteKey = Pick<Note, "account" | "series" | "slug">;

const isOneOff = (n: NoteKey) => n.account === "confuse_coder.dev" && !n.series;

/** Group name, or null for news. A new season folder without a line above is shown under its folder name. */
export function groupOf(n: NoteKey): string | null {
  if (isOneOff(n)) return GUIDES[n.slug] ?? null;
  return SEASON_GROUP[`${n.account}/${n.series}`] ?? n.series;
}

export function topicOf(n: NoteKey): TopicId {
  const g = groupOf(n);
  if (g === null) return "news";
  return GROUPS.find((x) => x.name === g)?.topic ?? (n.account === "confuse_coder" ? "dsa" : "career");
}

export const isListed = (n: NoteKey) => groupOf(n) !== null;

/** "EP 03" inside a season. One-off guides have no order, so they say "Guide". */
export const rowLabel = (n: NoteKey & { ep: number }) => (isOneOff(n) ? "Guide" : `EP ${String(n.ep).padStart(2, "0")}`);

/** Group names of these notes in display order (unknown ones last). */
export function groupsIn(names: string[]): string[] {
  const rank = (g: string) => GROUPS.findIndex((x) => x.name === g) + 1 || 99;
  return [...new Set(names)].sort((a, b) => rank(a) - rank(b));
}

/** Topics with their own page at /learn/<id>. */
export const LEARN_PAGES: { id: TopicId; title: string; lead: string; leadEn: string; search: string }[] = [
  { id: "dsa", title: "DSA", lead: "Recursion, graphs aur DP. Pehle notes padho, phir algorithm ko chalte hue dekho, phir khud try karo.", leadEn: "Recursion, graphs and DP. Read the notes, watch the algorithm run, then try it yourself.", search: "Search: BFS, merge sort, DP…" },
  { id: "ai-ml", title: "AI / ML", lead: "Machine kaise seekhti hai se lekar apna PDF chatbot banane tak. Order mein padho, har part pichle pe bana hai.", leadEn: "From how a machine learns to building your own PDF chatbot. Read in order; each part builds on the last.", search: "Search: RAG, memory, Claude…" },
  { id: "backend", title: "Backend", lead: "Woh cheezein jo real app ko chahiye: secrets, errors, validation, logging, login. Vibe coder ho toh yahin se shuru karo.", leadEn: "What a real app needs: secrets, errors, validation, logging, login. If you are a vibe coder, start here.", search: "Search: login, secrets, Redis…" },
];

/** Lists already show the episode, so drop it from the title:
    "Graphs EP 05 · Topological Sort", "DEV 15 · ClipShlip…", "…kit (DEV 13)", "…hai? Notes" */
export function cleanTitle(t: string): string {
  return t
    .replace(/^(?:[A-Za-z/]+\s+)?(?:EP|DEV)\s*\d+\s*[·:—–-]\s*/i, "")
    .replace(/\s*\(DEV\s*\d+\)\s*$/i, "")
    .replace(/\s+Notes$/i, "");
}
