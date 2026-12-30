import type { Buy, Level } from "./courses";

/** Set to true at launch: it puts the card on /courses. Also remove the two courses/lists excludes in sync-public.sh. */
export const LISTS_LIVE = true;

/** Same rules as RECURSION_BUY in courses.ts. */
export const LISTS_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2493657",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/lists-course/outline.json (the PDF is built from that file). */
export const LISTS_LEVELS: Level[] = [
  {
    hi: "Pehli chain", en: "The first chain",
    gain: { hi: "Har node sirf agle ko jaanta hai", en: "Each node only knows the next one" },
    lessons: [
      { hi: "Chain par chalo", en: "Walk the chain" },
      { hi: "Ek beech mein daalo", en: "Put one in" },
      { hi: "Ek ko nikaalo", en: "Take one out" },
      { hi: "Arrow ulte karo", en: "Turn the arrows" },
      { hi: "Do chain, ek chain", en: "Two chains, one chain" },
    ],
    boss: { hi: "Reverse Linked List II", en: "Reverse Linked List II" },
  },
  {
    hi: "Do chalne wale", en: "Two walkers",
    gain: { hi: "Ek chain, do pointer, ek chakkar", en: "One chain, two pointers, one pass" },
    lessons: [
      { hi: "Beech kahan hai?", en: "Where is the middle?" },
      { hi: "k kadam aage", en: "k steps ahead" },
      { hi: "Gol gol", en: "Round in circles" },
      { hi: "Circle kahan shuru?", en: "Where the circle starts" },
    ],
    boss: { hi: "Reorder List", en: "Reorder List" },
  },
  {
    hi: "Kaato aur jodo", en: "Cut and join",
    gain: { hi: "Badi chain ko chhote kaam mein baanto", en: "Split a big job on a chain into small ones" },
    lessons: [
      { hi: "School wala jod", en: "Add like at school" },
      { hi: "Do do karke", en: "Two by two" },
      { hi: "Chain sort karo", en: "Sort the chain" },
      { hi: "Copy banao", en: "Make a copy" },
    ],
    boss: { hi: "Reverse Nodes in k-Group", en: "Reverse Nodes in k-Group" },
  },
  {
    hi: "Stack", en: "Stack",
    gain: { hi: "Jo aakhir mein aaya, wo pehle jaayega", en: "Last in, first out" },
    lessons: [
      { hi: "Plates ka dher", en: "A pile of plates" },
      { hi: "Sabse chhota yaad rakho", en: "Remember the smallest" },
      { hi: "Calculator", en: "The calculator" },
      { hi: "Takkar", en: "Crash" },
    ],
    boss: { hi: "Longest Valid Parentheses", en: "Longest Valid Parentheses" },
  },
  {
    hi: "Monotonic stack", en: "Monotonic stack",
    gain: { hi: "Dher jo ek hi taraf jaata hai", en: "A pile that only goes one way" },
    lessons: [
      { hi: "Agla lamba kaun?", en: "Who is taller next?" },
      { hi: "Peeche dekho", en: "Look back" },
      { hi: "Har ek ka hissa", en: "Everyone’s share" },
      { hi: "Beech wala pakdo", en: "Catch the middle one" },
    ],
    boss: { hi: "Maximal Rectangle", en: "Maximal Rectangle" },
  },
  {
    hi: "Queue", en: "Queue",
    gain: { hi: "Jo pehle aaya, wo pehle jaayega", en: "First in, first out" },
    lessons: [
      { hi: "Line mein lago", en: "Stand in line" },
      { hi: "Do dher, ek line", en: "Two piles, one line" },
      { hi: "Gol queue", en: "The round queue" },
      { hi: "Window ka champion", en: "Champion of the window" },
    ],
    boss: { hi: "LRU Cache", en: "LRU Cache" },
  },
];

export const LISTS_LESSONS = LISTS_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
