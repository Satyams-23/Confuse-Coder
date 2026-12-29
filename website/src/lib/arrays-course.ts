import type { Buy, Level } from "./courses";

/** Set to true at launch: it puts the card on /courses. Also remove the two courses/arrays excludes in sync-public.sh. */
export const ARRAYS_LIVE = true;

/** Same rules as RECURSION_BUY in courses.ts. */
export const ARRAYS_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2493635",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/arrays-course/outline.json (the PDF is built from that file). */
export const ARRAYS_LEVELS: Level[] = [
  {
    hi: "Ek pass", en: "One pass",
    gain: { hi: "List ek baar padho, kaam ho jaaye", en: "Read the list once and be done" },
    lessons: [
      { hi: "Sabse lamba kaun", en: "Who is tallest" },
      { hi: "Khaali jagah bharo", en: "Close the gaps" },
      { hi: "Ginti alag list mein", en: "Count in a second list" },
      { hi: "Ulta karke ghumao", en: "Turn it by flipping" },
      { hi: "Ab tak ka sabse achha", en: "Best so far" },
    ],
    boss: { hi: "Next Permutation", en: "Next Permutation" },
  },
  {
    hi: "Chalta total", en: "Running totals",
    gain: { hi: "Ek baar jodo, baar baar use karo", en: "Add once, use it many times" },
    lessons: [
      { hi: "Yahan tak ka total", en: "Total up to here" },
      { hi: "Left aur right", en: "From the left, from the right" },
      { hi: "Ye total pehle dekha hai", en: "Seen this total before" },
      { hi: "Bas shuru aur end par likho", en: "Mark the start and the end" },
    ],
    boss: { hi: "Trapping Rain Water", en: "Trapping Rain Water" },
  },
  {
    hi: "Do ungliyan", en: "Two pointers",
    gain: { hi: "Do jagah se chalo, ek loop bachao", en: "Walk from two places, save a loop" },
    lessons: [
      { hi: "Dono end se", en: "From both ends" },
      { hi: "Kaunsi taraf hilein", en: "Which side moves" },
      { hi: "Teen dost, ek total", en: "Three that add up" },
      { hi: "Teen rang, ek pass", en: "Three colours, one pass" },
    ],
    boss: { hi: "4Sum", en: "4Sum" },
  },
  {
    hi: "Khidki", en: "Sliding window",
    gain: { hi: "Lagataar hissa, bina dobara ginne", en: "A run of items, without counting again" },
    lessons: [
      { hi: "Fix size ki khidki", en: "A window of fixed size" },
      { hi: "Badhao aur ghatao", en: "Stretch and shrink" },
      { hi: "Zyada se zyada k", en: "At most k" },
      { hi: "Theek k", en: "Exactly k" },
    ],
    boss: { hi: "Subarrays with K Different Integers", en: "Subarrays with K Different Integers" },
  },
  {
    hi: "Sort aur search", en: "Sort and search",
    gain: { hi: "Order bana lo, phir aadha chhodte jao", en: "Put it in order, then drop half each time" },
    lessons: [
      { hi: "Pehle sort, phir jodo", en: "Sort first, then join" },
      { hi: "Aadha chhodo", en: "Drop half" },
      { hi: "Ghumi hui list", en: "The turned list" },
      { hi: "Jawab guess karo", en: "Guess the answer" },
    ],
    boss: { hi: "Split Array Largest Sum", en: "Split Array Largest Sum" },
  },
  {
    hi: "Mushkil wale", en: "The hard ones",
    gain: { hi: "Grid, vote aur stack ki trick", en: "Grids, votes and a stack" },
    lessons: [
      { hi: "Photo ghumao", en: "Turn the photo" },
      { hi: "Vote kaato", en: "Cancel the votes" },
      { hi: "Index hi nishaan", en: "The index is the mark" },
      { hi: "Kaun wait kar raha hai", en: "Who is still waiting" },
    ],
    boss: { hi: "Largest Rectangle in Histogram", en: "Largest Rectangle in Histogram" },
  },
];

export const ARRAYS_LESSONS = ARRAYS_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
