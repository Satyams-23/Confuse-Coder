import type { Metadata } from "next";
import { STRINGS_BUY, STRINGS_LEVELS } from "@/lib/strings-course";
import { CourseView } from "../CourseView";
import { GuessQuiz } from "../GuessQuiz";
import { LevelBoxes } from "../LevelMaps";

export const metadata: Metadata = {
  title: "Strings course · Confuse Coder",
  description: "Learn strings in 6 levels: letters, words, windows, stacks, palindromes and tries. Pictures, practice and solutions, in English and Hinglish.",
};

/** the word of the sample lesson; the first `on` letters are the longest streak */
function Word({ on }: { on: number }) {
  return (
    <svg viewBox="0 0 400 76" role="img" aria-label={on ? "cartoon, with carto marked" : "cartoon"}>
      {[..."cartoon"].map((c, i) => (
        <g key={i}>
          <rect x={10 + i * 55} y="12" width="50" height="50" rx="8" fill={i < on ? "#FFCB3D" : "#fff"} />
          <text x={35 + i * 55} y="45" textAnchor="middle">
            {c}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function StringsCourse() {
  return (
    <CourseView
      name="Strings"
      folder="strings"
      levels={STRINGS_LEVELS}
      buy={STRINGS_BUY}
      title={["Strings, is baar samajh aayenge", "Strings that finally make sense"]}
      lead={["Ek akshar se shuru, brackets, palindrome aur letters ke ped tak.", "Start with a single letter, end with brackets, palindromes and a tree of letters."]}
      map={<LevelBoxes levels={STRINGS_LEVELS} word="STRING" />}
      quiz={{
        ask: ["“cartoon” mein sabse lambi streak kitni, jisme koi akshar do baar na aaye?", "In “cartoon”, how long is the longest streak with no letter twice?"],
        help: ["Akshar saath saath hone chahiye. Kisi bhi akshar se shuru kar sakte ho.", "The letters must be side by side. You can start at any letter."],
        play: (
          <GuessQuiz
            options={[["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"]]}
            answer={1}
            before={<Word on={0} />}
            after={<Word on={5} />}
            right={["Sahi! 5: carto.", "Right! 5: carto."]}
            wrong={["Jawab 5 hai: carto.", "The answer is 5: carto."]}
            why={["Doosra o aate hi streak tooti. Lamba text ho toh har shuruaat alag se dekhna slow hai. Lesson mein dekho ki ek hi chakkar mein kaise hota hai.", "The second o ends the streak. In a long text, trying every start is slow. The lesson does it in a single walk."]}
          />
        ),
      }}
      change={{
        now: ["Akshar gin lete ho, par substring ya palindrome wale sawaal mein samajh nahi aata ki shuru kahan se karein.", "You can count letters, but a substring or palindrome question leaves you unsure where to start."],
        then: ["Naye sawaal par tum poochte ho: ginti kaafi hai? Window chalegi? Stack chahiye? Ya beech se bahar jaana hai? Sawaal ke shabdon se jawab mil jaata hai.", "You ask about a new problem: is counting enough? Does a window work? Do I need a stack, or should I grow from the middle? The words of the problem point to the answer."],
      }}
      sample={{
        file: "streak",
        lesson: "No letter twice",
        title: ["Cartoon wala lesson padhkar dekho", "Read the cartoon lesson"],
        peek: [
          { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
          { page: 3, hi: "Window kaise chalti hai, picture mein", en: "How the window moves, in a picture" },
          { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
        ],
      }}
      faq={[
        {
          q: ["Pehle Arrays course karna zaroori hai?", "Do I need the Arrays course first?"],
          a: ["Nahi. C++ mein loop, function, vector aur string aate hain, toh yahin se shuru kar sakte ho.", "No. If you know loops, functions, vectors and strings in C++, you can start here."],
        },
        {
          q: ["Kya ye sirf beginners ke liye hai?", "Is this only for beginners?"],
          a: ["Nahi. Aage ke levels mein Text Justification, Minimum Window Substring aur Word Search II jaise sawaal hain. Shuru ke levels aate hain toh quick test dekar aage badh jao.", "No. Later levels have problems like Text Justification, Minimum Window Substring and Word Search II. If you know the early levels, pass the quick test and skip ahead."],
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
