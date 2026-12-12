import javascript from "@/content/interview/javascript.json";
import javascriptConcepts from "@/content/interview/javascript.concepts.json";

export type Question = { level: string; q: string; answer: string; code?: string; output?: string };
export type Area = { area: string; items: string[] };
export type Topic = { slug: string; name: string; lang: string; questions: Question[]; concepts?: Area[] };

/** Newest first. To add a topic: drop src/content/interview/<slug>.json and add one line here. */
export const TOPICS: Topic[] = [{ slug: "javascript", name: "JavaScript", lang: "Node.js", questions: javascript, concepts: javascriptConcepts }];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
