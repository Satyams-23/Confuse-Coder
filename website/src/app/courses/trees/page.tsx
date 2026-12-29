import type { Metadata } from "next";
import { TREES_BUY, TREES_LEVELS } from "@/lib/trees-course";
import { CourseView } from "../CourseView";
import { GuessQuiz } from "../GuessQuiz";
import { LevelTree } from "../LevelMaps";

export const metadata: Metadata = {
  title: "Trees course · Confuse Coder",
  description: "Learn binary trees in 6 levels: first walks, answers from below, level order, search trees, paths and rebuilding a tree. Pictures, practice and solutions, in English and Hinglish.",
};

const AT = [[160, 36], [90, 106], [230, 106], [55, 176]];

/** the tree of the sample lesson, with somebody looking at it from the right */
function Tree({ seen }: { seen: number[] }) {
  return (
    <svg viewBox="0 0 400 212" role="img" aria-label="1 on top, 2 and 3 below it, 4 is the left child of 2">
      <path className="cv-line" d="M160 36L90 106L55 176M160 36L230 106" />
      {seen.map((i) => (
        <path key={i} d={`M340 106L${AT[i]}`} stroke="#FF6A1A" strokeWidth="3" strokeDasharray="7 7" />
      ))}
      {AT.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="25" fill={seen.length === 0 ? "#fff" : seen.includes(i) ? "#FFCB3D" : "#A3988D"} />
          <text x={x} y={y + 8} textAnchor="middle">
            {i + 1}
          </text>
        </g>
      ))}
      <path className="cv-eye" d="M310 106Q345 72 380 106Q345 140 310 106Z" fill="#fff" />
      <circle cx="345" cy="106" r="11" fill="#FF6A1A" />
    </svg>
  );
}

export default function TreesCourse() {
  return (
    <CourseView
      name="Trees"
      folder="trees"
      levels={TREES_LEVELS}
      buy={TREES_BUY}
      title={["Trees, is baar samajh aayenge", "Trees that finally make sense"]}
      lead={["Ped ke log ginne se shuru, search tree, raaste aur poora ped wapas banane tak.", "Start by counting the people in a tree, end with search trees, paths and rebuilding a whole tree."]}
      map={<LevelTree levels={TREES_LEVELS} />}
      quiz={{
        ask: ["Tum ped ke right mein khade ho. Kaunse number dikhenge?", "You stand to the right of the tree. Which numbers do you see?"],
        help: ["Har manzil par sirf ek dikhta hai, baaki uske peeche chhup jaate hain.", "On each floor you see only one. The others are hidden behind it."],
        play: (
          <GuessQuiz
            options={[["1 3", "1 3"], ["1 3 4", "1 3 4"], ["1 2 4", "1 2 4"], ["1 2 3", "1 2 3"]]}
            answer={1}
            before={<Tree seen={[]} />}
            after={<Tree seen={[0, 2, 3]} />}
            right={["Sahi! 1, 3 aur 4.", "Right! 1, 3 and 4."]}
            wrong={["Jawab 1, 3, 4 hai.", "The answer is 1, 3, 4."]}
            why={["4 left side par hai, phir bhi dikhta hai, kyunki uski manzil par aur koi nahi. Isiliye sirf right right jaane wala code galat hota hai.", "The 4 is on the left, but nobody else is on its floor, so you see it. That is why code that only goes right is wrong."]}
          />
        ),
      }}
      change={{
        now: ["Recursion samajh aata hai, par tree ke sawaal mein ye nahi pata chalta ki function kya return kare.", "You understand recursion, but in a tree problem you can’t tell what the function should return."],
        then: ["Naye sawaal par tum poochte ho: bachchon se kya chahiye? Parent ko kya bolna hai? Manzil manzil padhna hai? Raaste mein kya saath le jaana hai? Code inhi jawabon se banta hai.", "You ask about a new problem: what do I need from the children? What do I tell the parent? Do I read floor by floor? What do I carry along the path? The code comes from those answers."],
      }}
      sample={{
        file: "side",
        lesson: "Seen from the side",
        title: ["Side se dekhne wala lesson padhkar dekho", "Read the lesson about the view from the side"],
        peek: [
          { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
          { page: 3, hi: "Idea pehle picture mein", en: "The idea comes as a picture first" },
          { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
        ],
      }}
      faq={[
        {
          q: ["Pehle Recursion course karna zaroori hai?", "Do I need the Recursion course first?"],
          a: ["Nahi. Bas itna pata ho ki function khud ko call kar sakta hai, aur C++ mein loop, function aur vector aane chahiye.", "No. It’s enough to know that a function can call itself, plus loops, functions and vectors in C++."],
        },
        {
          q: ["Search tree bhi hai?", "Are search trees included?"],
          a: ["Haan, Level 4 poora search tree par hai: dhoondhna, sorted order, check karna aur node hatana.", "Yes. Level 4 is all about search trees: finding, sorted order, checking and removing a node."],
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
