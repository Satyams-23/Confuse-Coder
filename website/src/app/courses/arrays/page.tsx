import type { Metadata } from "next";
import { ARRAYS_BUY, ARRAYS_LEVELS } from "@/lib/arrays-course";
import { CourseView } from "../CourseView";
import { LevelBoxes } from "../LevelMaps";
import { WaterQuiz } from "./WaterQuiz";
import "./arrays.css";

export const metadata: Metadata = {
  title: "Arrays course · Confuse Coder",
  description: "Learn arrays in 6 levels: one pass, running totals, two pointers, sliding window, binary search and the hard ones. Pictures, practice and solutions, in English and Hinglish.",
};

export default function ArraysCourse() {
  return (
    <CourseView
      name="Arrays"
      folder="arrays"
      levels={ARRAYS_LEVELS}
      buy={ARRAYS_BUY}
      title={["Arrays, is baar samajh aayenge", "Arrays that finally make sense"]}
      lead={["List ek baar padhne se shuru, sliding window, binary search aur histogram tak.", "Start by reading a list once, end with sliding windows, binary search and histograms."]}
      map={<LevelBoxes levels={ARRAYS_LEVELS} />}
      quiz={{
        ask: ["Kin do deewaron ke beech sabse zyada paani rukega?", "Which two walls hold the most water?"],
        help: ["Do deewar par tap karo. Paani chhoti deewar tak hi chadhta hai.", "Tap two walls. The water only rises to the lower one."],
        play: <WaterQuiz />,
      }}
      change={{
        now: ["Do loop wala code ban jaata hai. Phir time limit exceed hota hai, aur tez tarika nahi soojhta.", "You can write the version with two loops. Then it hits the time limit, and the faster way doesn’t come to you."],
        then: [
          "Naye sawaal par tum poochte ho: ek pass kaafi hai? Totals save karun? Do pointer, window, ya pehle sort? Sawaal ke shabdon se jawab mil jaata hai.",
          "You ask about a new problem: is one pass enough? Do I save totals? Two pointers, a window, or sort first? The words of the problem point to the answer.",
        ],
      }}
      sample={{
        file: "water",
        lesson: "Which side moves",
        title: ["Paani wala lesson padhkar dekho", "Read the water lesson"],
        peek: [
          { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
          { page: 3, hi: "Idea pehle picture mein", en: "The idea comes as a picture first" },
          { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
        ],
      }}
      faq={[
        {
          q: ["Pehle koi aur course karna zaroori hai?", "Do I need another course first?"],
          a: ["Nahi. C++ mein loop, function aur vector aate hain, toh yahin se shuru kar sakte ho.", "No. If you know loops, functions and vectors in C++, you can start here."],
        },
        {
          q: ["Arrays toh aasaan hain. Course kyun?", "Aren’t arrays easy?"],
          a: [
            "List padhna aasaan hai. Lekin Trapping Rain Water, Next Permutation aur Largest Rectangle bhi array ke hi sawaal hain. Course wahan tak ek ek kadam mein le jaata hai. Shuru ke levels aate hain toh quick test dekar aage badh jao.",
            "Reading a list is easy. But Trapping Rain Water, Next Permutation and Largest Rectangle are array problems too. The course takes you there one step at a time. If you know the early levels, pass the quick test and skip ahead.",
          ],
        },
        {
          q: ["Java ya Python walon ke liye?", "I use Java or Python"],
          a: ["Pictures, idea aur practice har language mein kaam aayenge, lekin code abhi sirf C++ mein hai.", "The pictures, ideas and practice work in any language, but the code is only in C++ for now."],
        },
        {
          q: ["English lun ya Hinglish?", "English or Hinglish?"],
          a: ["Dono milenge. Hinglish se samjho, English se interview ke words pakdo.", "You get both. Read whichever is easier for you."],
        },
        {
          q: ["Pasand na aaye toh?", "What if I don’t like it?"],
          a: ["Khareedne ke 7 din ke andar Topmate par message karo. Poora paisa wapas milega.", "Message me on Topmate within 7 days of buying and you get a full refund."],
        },
      ]}
    />
  );
}
