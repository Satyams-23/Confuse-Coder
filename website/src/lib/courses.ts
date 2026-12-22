/** Courses launched 22 Dec 2026. Set false to hide the Courses link in the menu again. */
const COURSES_LIVE = true;
export const SHOW_COURSES = COURSES_LIVE || process.env.NODE_ENV === "development";

/** Price, and the Topmate product page. While url is null the page shows the price but no buy button.
    At 50 buyers: set price to 199 and remove `next`. */
export type Buy = { url: string | null; price: number; next?: { price: number; after: number } };
export const RECURSION_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2474048",
  price: 99,
  next: { price: 199, after: 50 },
};

type Text = { hi: string; en: string };
export type Level = Text & { gain: Text; lessons: Text[]; boss: Text };

export const LEVELS: Level[] = [
  {
    hi: "Samajh", en: "The idea",
    gain: { hi: "Function khud ko call kaise karta hai", en: "How a function calls itself" },
    lessons: [
      { hi: "Recursion kya hai", en: "What recursion is" },
      { hi: "Base case: kab rukna hai", en: "Base case: when to stop" },
      { hi: "Call stack", en: "The call stack" },
      { hi: "Stack overflow", en: "Stack overflow" },
      { hi: "Recursion khud kaise likhein", en: "How to write your own recursion" },
      { hi: "Recursion tree aur time", en: "The recursion tree and time" },
    ],
    boss: { hi: "Fibonacci Number, tree ke saath", en: "Fibonacci Number, with its tree" },
  },
  {
    hi: "Haath jamao", en: "Build the habit",
    gain: { hi: "Chhote sawaal, jab tak haath na baith jaaye", en: "Small problems until it feels natural" },
    lessons: [
      { hi: "Numbers", en: "Numbers" },
      { hi: "Arrays", en: "Arrays" },
      { hi: "Strings aur palindrome", en: "Strings and palindromes" },
      { hi: "Fast power", en: "Fast power" },
    ],
    boss: { hi: "Pow(x, n)", en: "Pow(x, n)" },
  },
  {
    hi: "Tod ke jodna", en: "Split and join",
    gain: { hi: "Bada problem chhote hisson mein", en: "Turn one big problem into small ones" },
    lessons: [
      { hi: "Binary search", en: "Binary search" },
      { hi: "Merge sort", en: "Merge sort" },
      { hi: "Quick sort", en: "Quick sort" },
    ],
    boss: { hi: "Sort an Array, bina dekhe", en: "Sort an Array, without looking" },
  },
  {
    hi: "Choice lena", en: "Making choices",
    gain: { hi: "Har step par: lo ya chhodo", en: "At every step: take or skip" },
    lessons: [
      { hi: "Subsets", en: "Subsets" },
      { hi: "Duplicates wale subsets", en: "Subsets with duplicates" },
      { hi: "Combination sum", en: "Combination sum" },
      { hi: "Permutations", en: "Permutations" },
      { hi: "Generate parentheses", en: "Generate parentheses" },
    ],
    boss: { hi: "Phone keypad ke letter combinations", en: "Letter Combinations of a Phone Number" },
  },
  {
    hi: "Galat ho toh wapas", en: "Going back",
    gain: { hi: "Choice + undo = backtracking", en: "Choice + undo = backtracking" },
    lessons: [
      { hi: "Word search", en: "Word search" },
      { hi: "Palindrome partitioning", en: "Palindrome partitioning" },
      { hi: "N-Queens", en: "N-Queens" },
      { hi: "Sudoku", en: "Sudoku" },
    ],
    boss: { hi: "Sudoku Solver, bina dekhe", en: "Sudoku Solver, without looking" },
  },
  {
    hi: "Repeat kaam band", en: "No repeated work",
    gain: { hi: "Yahin se DP shuru hota hai", en: "This is where DP begins" },
    lessons: [
      { hi: "Memoization", en: "Memoization" },
      { hi: "Tabulation", en: "Tabulation" },
      { hi: "Grid paths", en: "Grid paths" },
    ],
    boss: { hi: "Climbing Stairs, dono tareeke se", en: "Climbing Stairs, both ways" },
  },
];

export const LESSON_COUNT = LEVELS.reduce((n, l) => n + l.lessons.length, 0);
/** Two practice problems in every lesson. */
export const PRACTICE_COUNT = LESSON_COUNT * 2;
