import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { T } from "@/components/T";
import { LESSON_COUNT, LEVELS } from "@/lib/courses";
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
