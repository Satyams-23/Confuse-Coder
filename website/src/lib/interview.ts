import mongo from "@/content/interview/mongo.json";
import mongoConcepts from "@/content/interview/mongo.concepts.json";
import git from "@/content/interview/git.json";
import gitConcepts from "@/content/interview/git.concepts.json";
import ts from "@/content/interview/ts.json";
import tsConcepts from "@/content/interview/ts.concepts.json";
import java from "@/content/interview/java.json";
import javaConcepts from "@/content/interview/java.concepts.json";
import spring from "@/content/interview/spring.json";
import springConcepts from "@/content/interview/spring.concepts.json";
import cn from "@/content/interview/cn.json";
import cnConcepts from "@/content/interview/cn.concepts.json";
import python from "@/content/interview/python.json";
import pythonConcepts from "@/content/interview/python.concepts.json";
import node from "@/content/interview/node.json";
import nodeConcepts from "@/content/interview/node.concepts.json";
import rest from "@/content/interview/rest.json";
import restConcepts from "@/content/interview/rest.concepts.json";
import react from "@/content/interview/react.json";
import reactConcepts from "@/content/interview/react.concepts.json";
import dbms from "@/content/interview/dbms.json";
import dbmsConcepts from "@/content/interview/dbms.concepts.json";
import oop from "@/content/interview/oop.json";
import oopConcepts from "@/content/interview/oop.concepts.json";
import sql from "@/content/interview/sql.json";
import sqlConcepts from "@/content/interview/sql.concepts.json";
import sqlSetup from "@/content/interview/sql.setup.json";
import javascript from "@/content/interview/javascript.json";
import javascriptConcepts from "@/content/interview/javascript.concepts.json";

export type Question = { level: string; q: string; answer: string; code?: string; output?: string };
export type Area = { area: string; items: string[] };
export type Topic = { slug: string; name: string; lang: string; questions: Question[]; concepts?: Area[]; setup?: string };

/** Newest first. To add a topic: drop src/content/interview/<slug>.json and add one line here. */
export const TOPICS: Topic[] = [
  { slug: "mongo", name: "MongoDB", lang: "MongoDB 8.0", questions: mongo, concepts: mongoConcepts },
  { slug: "git", name: "Git", lang: "Git 2.43", questions: git, concepts: gitConcepts },
  { slug: "ts", name: "TypeScript", lang: "TypeScript 6.0 (Node 22)", questions: ts, concepts: tsConcepts },
  { slug: "java", name: "Java", lang: "Java 21", questions: java, concepts: javaConcepts },
  { slug: "spring", name: "Spring Boot", lang: "Spring Boot 4.2 (Java 21)", questions: spring, concepts: springConcepts },
  { slug: "cn", name: "Computer Networks", lang: "Python 3.13", questions: cn, concepts: cnConcepts },
  { slug: "python", name: "Python", lang: "Python 3.13", questions: python, concepts: pythonConcepts },
  { slug: "node", name: "Node.js", lang: "Node.js 22", questions: node, concepts: nodeConcepts },
  { slug: "react", name: "React", lang: "React 19 (Node 22)", questions: react, concepts: reactConcepts },
  { slug: "rest", name: "REST API", lang: "Node.js 22", questions: rest, concepts: restConcepts },
  { slug: "dbms", name: "DBMS", lang: "SQLite 3.45", questions: dbms, concepts: dbmsConcepts },
  { slug: "oop", name: "OOP", lang: "Java 17 / Python 3", questions: oop, concepts: oopConcepts },
  { slug: "sql", name: "SQL", lang: "SQLite 3.45", questions: sql, concepts: sqlConcepts, setup: sqlSetup },
  { slug: "javascript", name: "JavaScript", lang: "Node.js", questions: javascript, concepts: javascriptConcepts },
];

export const getTopic = (slug: string) => TOPICS.find((t) => t.slug === slug);
