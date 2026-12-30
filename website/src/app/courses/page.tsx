import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { LESSON_COUNT, LEVELS } from "@/lib/courses";
import { ARRAYS_LESSONS, ARRAYS_LEVELS, ARRAYS_LIVE } from "@/lib/arrays-course";
import { LISTS_LESSONS, LISTS_LEVELS, LISTS_LIVE } from "@/lib/lists-course";
import { STRINGS_LESSONS, STRINGS_LEVELS, STRINGS_LIVE } from "@/lib/strings-course";
import { TREES_LESSONS, TREES_LEVELS, TREES_LIVE } from "@/lib/trees-course";
import { DP_LESSONS, DP_LEVELS, DP_LIVE } from "@/lib/dp-course";
import { GRAPH_LESSONS, GRAPH_LEVELS } from "./graphs/levels";
import "../docs.css";
import "./course.css";
import "./recursion/recursion.css";

export const metadata: Metadata = {
  title: "Courses · Confuse Coder",
  description: "Step-by-step coding courses with pictures, practice and solutions, in English and Hinglish.",
};

/** cover = first page of the sample lesson, in public/courses/<course>/ */
const COURSES = [
  { href: "/courses/recursion", cover: "subsets", name: "Recursion + Backtracking", levels: LEVELS.length, lessons: LESSON_COUNT, hi: "Pizza ke sawaal se shuru, Sudoku solver tak.", en: "Start with a pizza question, end with a Sudoku solver." },
  { href: "/courses/graphs", cover: "bfs", name: "Graphs", levels: GRAPH_LEVELS.length, lessons: GRAPH_LESSONS, hi: "Metro map se shuru, Dijkstra aur Word Ladder tak.", en: "Start with a metro map, end with Dijkstra, bridges and Word Ladder." },
  // shows up once DP_LIVE is true (the page and its files are kept out of sync-public.sh until then)
  ...(DP_LIVE ? [{ href: "/courses/dp", cover: "coins", name: "Dynamic Programming", levels: DP_LEVELS.length, lessons: DP_LESSONS, hi: "Ek dohraye hue sawaal se shuru, tree aur bitmask tak.", en: "Start with one repeated question, end with trees and bitmasks." }] : []),
  // same rule as DP_LIVE
  ...(ARRAYS_LIVE ? [{ href: "/courses/arrays", cover: "water", name: "Arrays", levels: ARRAYS_LEVELS.length, lessons: ARRAYS_LESSONS, hi: "List ek baar padhne se shuru, sliding window aur histogram tak.", en: "Start by reading a list once, end with sliding windows and histograms." }] : []),
  ...(STRINGS_LIVE ? [{ href: "/courses/strings", cover: "streak", name: "Strings", levels: STRINGS_LEVELS.length, lessons: STRINGS_LESSONS, hi: "Ek akshar se shuru, palindrome aur Word Search tak.", en: "Start with a single letter, end with palindromes and Word Search." }] : []),
  ...(TREES_LIVE ? [{ href: "/courses/trees", cover: "side", name: "Trees", levels: TREES_LEVELS.length, lessons: TREES_LESSONS, hi: "Ped ke log ginne se shuru, search tree aur raaston tak.", en: "Start by counting the people in a tree, end with search trees and paths." }] : []),
  ...(LISTS_LIVE ? [{ href: "/courses/lists", cover: "circles", name: "Linked List, Stack, Queue", levels: LISTS_LEVELS.length, lessons: LISTS_LESSONS, hi: "Chain ke pehle node se shuru, LRU Cache tak.", en: "Start at the first node of a chain, end with LRU Cache." }] : []),
];

export default function CoursesPage() {
  return (
    <>
      <Nav />
      <main className="d-page c-page">
        <nav className="d-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>Courses</span>
        </nav>
        <h1 className="d-h1">Courses</h1>
        <p className="d-lead">
          <T hi="Ek topic, shuru se end tak. Padho, guess karo, phir khud solve karo." en="One topic, start to finish. Read, guess, then solve it yourself." />
        </p>
        {COURSES.map((c) => (
          <Link key={c.href} href={c.href} className="r-card">
            <span className="r-card-img">
              {(["en", "hi"] as const).map((l) => (
                <Image key={l} data-l={l} src={`${c.href}/${c.cover}-${l}-1.webp`} alt="" width={390} height={760} sizes="180px" priority />
              ))}
            </span>
            <span className="r-card-text">
              <strong>{c.name}</strong>
              <span>
                <T hi={c.hi} en={c.en} />
              </span>
              <span className="r-meta">
                {c.levels} levels · {c.lessons} lessons · C++ · English + Hinglish
              </span>
              <span className="d-btn primary">
                <T hi="Course dekho" en="See the course" />
              </span>
            </span>
          </Link>
        ))}
      </main>
      <Footer />
    </>
  );
}
