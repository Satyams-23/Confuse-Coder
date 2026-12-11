import javascript from "@/content/interview/javascript.json";

export type Question = { level: string; q: string; answer: string; code?: string; output?: string };
export type Topic = { slug: string; name: string; lang: string; questions: Question[] };

/** Newest first. To add a topic: drop src/content/interview/<slug>.json and add one line here. */
export const TOPICS: Topic[] = [{ slug: "javascript", name: "JavaScript", lang: "Node.js", questions: javascript }];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
