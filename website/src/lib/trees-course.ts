import type { Buy, Level } from "./courses";

/** Set to true at launch: it puts the card on /courses. Also remove the two courses/trees excludes in sync-public.sh. */
export const TREES_LIVE = true;

/** Same rules as RECURSION_BUY in courses.ts. */
export const TREES_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2493650",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/trees-course/outline.json (the PDF is built from that file). */
export const TREES_LEVELS: Level[] = [
  {
    hi: "Pehla ped", en: "The first tree",
    gain: { hi: "Bachchon se poochho, phir jawab do", en: "Ask the children, then answer" },
    lessons: [
      { hi: "Log gino", en: "Count the people" },
      { hi: "Kitna gehra?", en: "How deep is it?" },
      { hi: "Kya same hain?", en: "Are they the same?" },
      { hi: "Ulta kar do", en: "Turn it around" },
      { hi: "Chalne ke teen tareeke", en: "Three ways to walk" },
    ],
    boss: { hi: "Build a Tree from Preorder and Inorder", en: "Build a Tree from Preorder and Inorder" },
  },
  {
    hi: "Neeche se", en: "From below",
    gain: { hi: "Har node upar report karta hai", en: "Each node reports to its parent" },
    lessons: [
      { hi: "Balance hai?", en: "Is it balanced?" },
      { hi: "Sabse lamba raasta", en: "The longest way" },
      { hi: "Sabse paas ka common boss", en: "The nearest common boss" },
      { hi: "Sookhi daali kaato", en: "Cut the dead branches" },
    ],
    boss: { hi: "Binary Tree Maximum Path Sum", en: "Binary Tree Maximum Path Sum" },
  },
  {
    hi: "Manzil manzil", en: "Floor by floor",
    gain: { hi: "Queue ped ko row by row padhti hai", en: "A queue reads a tree row by row" },
    lessons: [
      { hi: "Har manzil padho", en: "Read each floor" },
      { hi: "Side se dekho", en: "Seen from the side" },
      { hi: "Kabhi left, kabhi right", en: "Left, then right" },
      { hi: "Kitna chauda?", en: "How wide is it?" },
    ],
    boss: { hi: "Vertical Order Traversal", en: "Vertical Order Traversal" },
  },
  {
    hi: "Search tree", en: "Search tree",
    gain: { hi: "Chhota left, bada right", en: "Small left, large right" },
    lessons: [
      { hi: "Left ya right?", en: "Left or right?" },
      { hi: "Ye toh sorted hai", en: "It is sorted" },
      { hi: "Sach mein BST hai?", en: "Is it really one?" },
      { hi: "Ek ko nikaalo", en: "Take one out" },
    ],
    boss: { hi: "Recover Binary Search Tree", en: "Recover Binary Search Tree" },
  },
  {
    hi: "Raaste", en: "Paths",
    gain: { hi: "Raaste mein kuch saath le chalo", en: "Carry something along the way" },
    lessons: [
      { hi: "Upar se leaf tak", en: "From top to leaf" },
      { hi: "Mere upar kya tha?", en: "What was above me?" },
      { hi: "Kahin se bhi shuru", en: "Start anywhere" },
      { hi: "Upar bhi jao", en: "Go up as well" },
    ],
    boss: { hi: "Binary Tree Cameras", en: "Binary Tree Cameras" },
  },
  {
    hi: "Banao aur rakho", en: "Build and store",
    gain: { hi: "List se ped, aur wapas", en: "From a list to a tree and back" },
    lessons: [
      { hi: "Do list se banao", en: "Build from two lists" },
      { hi: "Likh kar bhejo", en: "Write it down" },
      { hi: "Aadha chhod do", en: "Skip half of it" },
      { hi: "Ruko, phir chalo", en: "Stop and go on" },
    ],
    boss: { hi: "Recover a Tree From Preorder", en: "Recover a Tree From Preorder" },
  },
];

export const TREES_LESSONS = TREES_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
