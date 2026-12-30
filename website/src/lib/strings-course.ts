import type { Buy, Level } from "./courses";

/** Set to true at launch: it puts the card on /courses. Also remove the two courses/strings excludes in sync-public.sh. */
export const STRINGS_LIVE = true;

/** Same rules as RECURSION_BUY in courses.ts. */
export const STRINGS_BUY: Buy = {
  url: "https://topmate.io/confuse_coder/2493639",
  price: 99,
  next: { price: 199, after: 50 },
};

/** Same names as kits/strings-course/outline.json (the PDF is built from that file). */
export const STRINGS_LEVELS: Level[] = [
  {
    hi: "Akshar", en: "Letters",
    gain: { hi: "Har word akshar ki list hai", en: "Every word is a list of letters" },
    lessons: [
      { hi: "Akshar bhi number hai", en: "Letters are numbers" },
      { hi: "Dono end se padho", en: "Read from both ends" },
      { hi: "Akshar gino", en: "Count the letters" },
      { hi: "Jo ek hi baar aaya", en: "The one without a twin" },
      { hi: "Naya word banao", en: "Build a new word" },
    ],
    boss: { hi: "Group Anagrams", en: "Group Anagrams" },
  },
  {
    hi: "Shabd", en: "Words",
    gain: { hi: "Sentence kaato, palto, samjho", en: "Cut, turn and read sentences" },
    lessons: [
      { hi: "Words mein kaato", en: "Cut into words" },
      { hi: "Sentence palto", en: "Turn the sentence around" },
      { hi: "Same pattern", en: "The same pattern" },
      { hi: "Number padho", en: "Read a number" },
    ],
    boss: { hi: "Text Justification", en: "Text Justification" },
  },
  {
    hi: "Khidki", en: "Window",
    gain: { hi: "Lagataar akshar, ek hi chakkar", en: "Letters in a row, in one walk" },
    lessons: [
      { hi: "Koi akshar do baar nahi", en: "No letter twice" },
      { hi: "Same akshar, order kuch bhi", en: "Same letters, any order" },
      { hi: "Zyada se zyada k badlo", en: "Change at most k" },
      { hi: "Sab kuch andar", en: "Everything inside" },
    ],
    boss: { hi: "Minimum Window Substring", en: "Minimum Window Substring" },
  },
  {
    hi: "Stack", en: "Stack",
    gain: { hi: "Jo aakhri aaya, pehle jaayega", en: "Last in, first out" },
    lessons: [
      { hi: "Har bracket band?", en: "Does every bracket close?" },
      { hi: "Padosi kat gaye", en: "Neighbours cancel" },
      { hi: "Code kholo", en: "Unpack the code" },
      { hi: "Sabse chhota bachao", en: "Keep the smallest" },
    ],
    boss: { hi: "Basic Calculator", en: "Basic Calculator" },
  },
  {
    hi: "Mirror aur match", en: "Mirror and match",
    gain: { hi: "Palindrome aur text mein search", en: "Palindromes and searching in text" },
    lessons: [
      { hi: "Beech se phailo", en: "Grow from the middle" },
      { hi: "Chhupa hua word", en: "The hidden word" },
      { hi: "Text mein word dhoondho", en: "Find a word in a text" },
      { hi: "Text ka number", en: "A number for a text" },
    ],
    boss: { hi: "Shortest Palindrome", en: "Shortest Palindrome" },
  },
  {
    hi: "Bade auzaar", en: "Big tools",
    gain: { hi: "Bade number, packing aur trie", en: "Huge numbers, packing and tries" },
    lessons: [
      { hi: "Bahut bade number", en: "Numbers too big" },
      { hi: "Pack karo, kholo", en: "Pack and unpack" },
      { hi: "Aksharon ka ped", en: "A tree of letters" },
      { hi: "Khaali jagah wala word", en: "A word with a blank" },
    ],
    boss: { hi: "Word Search II", en: "Word Search II" },
  },
];

export const STRINGS_LESSONS = STRINGS_LEVELS.reduce((n, l) => n + l.lessons.length, 0);
