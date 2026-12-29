import type { Metadata } from "next";
import { LISTS_BUY, LISTS_LEVELS } from "@/lib/lists-course";
import { CourseView } from "../CourseView";
import { GuessQuiz } from "../GuessQuiz";
import { LevelChain } from "../LevelMaps";

export const metadata: Metadata = {
  title: "Linked List, Stack, Queue course · Confuse Coder",
  description: "Learn linked lists, stacks and queues in 6 levels, up to monotonic stacks and LRU Cache. Pictures, practice and solutions, in English and Hinglish.",
};

/** four nodes in a ring; [slow, fast] after each move */
const MOVES = [[3, 0], [0, 2], [1, 0], [2, 2]];
const RING = [[0, 0], [52, 0], [52, 52], [0, 52]];

function Track({ moves }: { moves: number }) {
  return (
    <svg viewBox="0 0 400 146" role="img" aria-label={moves > 1 ? "The gap goes 3, 2, 1, 0" : "A ring with four nodes, fast is three nodes behind slow"}>
      {MOVES.slice(0, moves).map(([slow, fast], k) => (
        <g key={k} transform={moves > 1 ? `translate(${24 + k * 100} 44)` : "translate(174 44)"}>
          <path className="cv-line" d="M0 0H52V52H0Z" />
          {RING.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="14" fill={i === fast ? "#FF6A1A" : i === slow ? "#FFCB3D" : "#fff"} />
          ))}
          <text className="cv-note" x="26" y="-26" textAnchor="middle">
            Gap {3 - k}
          </text>
        </g>
      ))}
      <circle cx="140" cy="132" r="8" fill="#FFCB3D" />
      <text className="cv-note" x="154" y="138">
        slow
      </text>
      <circle cx="220" cy="132" r="8" fill="#FF6A1A" />
      <text className="cv-note" x="234" y="138">
        fast
      </text>
    </svg>
  );
}

export default function ListsCourse() {
  return (
    <CourseView
      name="Linked List, Stack, Queue"
      folder="lists"
      levels={LISTS_LEVELS}
      buy={LISTS_BUY}
      title={["Linked list, stack aur queue, is baar samajh aayenge", "Linked lists, stacks and queues that finally make sense"]}
      lead={["Chain ke pehle node se shuru, monotonic stack aur LRU Cache tak.", "Start at the first node of a chain, end with monotonic stacks and LRU Cache."]}
      map={<LevelChain levels={LISTS_LEVELS} />}
      quiz={{
        ask: ["Do runner gol track par hain. Kitni baar chalne ke baad milenge?", "Two runners on a round track. After how many moves do they meet?"],
        help: ["Fast, slow se 3 node peeche hai. Har baar slow 1 kadam leta hai aur fast 2.", "Fast is 3 nodes behind slow. In every move slow takes 1 step and fast takes 2."],
        play: (
          <GuessQuiz
            options={[["1", "1"], ["3", "3"], ["6", "6"], ["Kabhi nahi", "Never"]]}
            answer={1}
            before={<Track moves={1} />}
            after={<Track moves={4} />}
            right={["Sahi! 3 baar.", "Right! 3 moves."]}
            wrong={["Jawab 3 hai.", "The answer is 3."]}
            why={["Har baar gap ek kam hota hai: 3, 2, 1, 0. Toh fast upar se kood nahi sakta. Isi se pata chalta hai ki linked list gol hai ya nahi.", "The gap shrinks by one each time: 3, 2, 1, 0. So fast can’t jump over slow. This is how you find out if a linked list has a circle."]}
          />
        ),
      }}
      change={{
        now: ["Theory yaad hai, par arrow badalte hi list toot jaati hai. Aur stack kab lagana hai, ye nahi soojhta.", "You know the theory, but the list breaks when you change the arrows. And you can’t tell when a problem wants a stack."],
        then: ["Naye sawaal par tum poochte ho: dummy chahiye? Do pointer chalenge? Kaun abhi wait kar raha hai? Pehle aaya hua pehle jaayega ya aakhri? Jawab se pattern mil jaata hai.", "You ask about a new problem: do I need a dummy? Do two pointers work? Who is still waiting? Does the first one leave first, or the last one? The answers give you the pattern."],
      }}
      sample={{
        file: "circles",
        lesson: "Round in circles",
        title: ["Do runner wala lesson padhkar dekho", "Read the lesson with the two runners"],
        peek: [
          { page: 1, hi: "Har lesson ek sawaal se shuru", en: "Every lesson starts with a question" },
          { page: 3, hi: "Gap kaise ghatta hai, picture mein", en: "How the gap shrinks, in a picture" },
          { page: 5, hi: "Galat code mein bug pakdo", en: "Catch the bug in broken code" },
        ],
      }}
      faq={[
        {
          q: ["Pehle koi aur course karna zaroori hai?", "Do I need another course first?"],
          a: ["Nahi. C++ mein loop, function aur vector aane chahiye, aur thoda pata ho ki pointer kya hota hai.", "No. You need loops, functions and vectors in C++, and a basic idea of what a pointer is."],
        },
        {
          q: ["Teeno ek hi course mein kyun?", "Why are all three in one course?"],
          a: ["Kyunki ye saath kaam aate hain. Aakhri boss LRU Cache mein list aur line dono lagte hain, aur queue do stacks se ban jaati hai.", "Because they work together. The last boss, LRU Cache, is a line built from a linked list, and a queue can be made from two stacks."],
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
