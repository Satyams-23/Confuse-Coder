export const toWords = (q: string) => q.trim().toLowerCase().split(/\s+/).filter(Boolean);

/** Every word must start a word in the text, so "ai" finds "AI memory" but not "email". */
export function matches(text: string, words: string[]): boolean {
  const t = text.toLowerCase();
  return words.every((w) => new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(t));
}
