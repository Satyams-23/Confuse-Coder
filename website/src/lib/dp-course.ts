import type { Buy, Level } from "./courses";

/** Set to true at launch: it puts the card on /courses. Also remove the two courses/dp excludes in sync-public.sh. */
export const DP_LIVE = true;

/** Same rules as RECURSION_BUY in courses.ts. */
export const DP_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2475694",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/dp-course/outline.json (the PDF is built from that file). */
export const DP_LEVELS: Level[] = [
  {
    hi: "Samajh", en: "The idea",
    gain: { hi: "Ek hi hisaab do baar mat karo", en: "Never work out the same thing twice" },
    lessons: [
      { hi: "Wahi sawaal baar baar", en: "The same question again" },
      { hi: "Jawab save karo", en: "Save the answer" },
      { hi: "Chhote se bade tak", en: "From small to big" },
      { hi: "Kya yaad rakhna hai", en: "What to remember" },
      { hi: "Sirf jawab nahi, poora plan", en: "Get the plan back" },
    ],
    boss: { hi: "Number of Dice Rolls With Target Sum", en: "Number of Dice Rolls With Target Sum" },
  },
  {
    hi: "Ek line mein", en: "Along one line",
    gain: { hi: "Har kadam par ek faisla", en: "One decision at every step" },
    lessons: [
      { hi: "Lo ya chhodo", en: "Take it or skip it" },
      { hi: "Yahan khatam hone wala best", en: "Best run ending here" },
      { hi: "Line ko kaato", en: "Cut the line" },
      { hi: "Badhti hui line", en: "Longest rising line" },
    ],
    boss: { hi: "Partition Array for Maximum Sum", en: "Partition Array for Maximum Sum" },
  },
  {
    hi: "Bag wale sawaal", en: "Bag problems",
    gain: { hi: "Limit mein sabse achha chuno", en: "Pick the best within a limit" },
    lessons: [
      { hi: "Bag mein kya rakhein", en: "What goes in the bag" },
      { hi: "Do barabar hisse", en: "Two equal halves" },
      { hi: "Jitni baar chaho", en: "Use it again and again" },
      { hi: "Kitne tareeke", en: "How many ways" },
    ],
    boss: { hi: "Ones and Zeroes", en: "Ones and Zeroes" },
  },
  {
    hi: "Table wale sawaal", en: "Table problems",
    gain: { hi: "Grid aur do words ko milana", en: "Grids, and comparing two words" },
    lessons: [
      { hi: "Upar se neeche", en: "Top to bottom" },
      { hi: "Sabse bada square", en: "The biggest square" },
      { hi: "Do lists mein common", en: "What two lists share" },
      { hi: "Ek word se doosra", en: "One word into another" },
    ],
    boss: { hi: "Interleaving String", en: "Interleaving String" },
  },
  {
    hi: "Haalat aur hisse", en: "States and ranges",
    gain: { hi: "Aaj kis haalat mein ho, kahan kaatna hai", en: "What state you are in, where to cut" },
    lessons: [
      { hi: "Paas hai ya nahi", en: "Holding or not" },
      { hi: "Sirf k baar", en: "Only k times" },
      { hi: "Beech se bahar tak", en: "From the middle out" },
      { hi: "Pehla cut kaunsa", en: "Which cut comes first" },
    ],
    boss: { hi: "Burst Balloons", en: "Burst Balloons" },
  },
  {
    hi: "Mushkil wale", en: "The hard ones",
    gain: { hi: "Tree, chune hue log aur digits", en: "Trees, chosen sets and digits" },
    lessons: [
      { hi: "Tree par DP", en: "DP on a tree" },
      { hi: "Kaun chuna ja chuka", en: "Who is already taken" },
      { hi: "Digits ginna", en: "Counting by digits" },
      { hi: "DP aur binary search", en: "DP with binary search" },
    ],
    boss: { hi: "Smallest Sufficient Team", en: "Smallest Sufficient Team" },
  },
];

export const DP_LESSONS = DP_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
