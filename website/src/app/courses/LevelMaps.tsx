import type { ReactNode } from "react";
import type { Level } from "@/lib/courses";

/** Six shapes = six levels, same drawings as the PDF covers. Each shape jumps to its level. */
const FILL = ["#FF6A1A", "#FFCB3D", "#fff", "#FFCB3D", "#D98A3D", "#FF6A1A"];

function Stop({ levels, i, children }: { levels: Level[]; i: number; children: ReactNode }) {
  return (
    <a href={`#level-${i + 1}`} aria-label={`Level ${i + 1}: ${levels[i].en}`}>
      {children}
    </a>
  );
}

/** Array boxes with an index above, or the letters of a six-letter word with the level above. */
export function LevelBoxes({ levels, word }: { levels: Level[]; word?: string }) {
  return (
    <svg className="cv-map" viewBox="0 0 330 300" role="group" aria-label="6 levels">
      {FILL.map((fill, i) => {
        const x = 12 + (i % 3) * 102;
        const y = 36 + Math.floor(i / 3) * 146;
        return (
          <Stop key={i} levels={levels} i={i}>
            <text className="cv-above" x={x + 51} y={y - 10} textAnchor="middle">
              {word ? i + 1 : `[${i}]`}
            </text>
            <rect x={x} y={y} width="102" height="96" fill={fill} />
            <text x={x + 51} y={y + 59} textAnchor="middle">
              {word ? word[i] : i + 1}
            </text>
          </Stop>
        );
      })}
    </svg>
  );
}

const NODES = [[165, 46], [85, 146], [245, 146], [45, 258], [125, 258], [245, 258]];
const EDGES = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]];

export function LevelTree({ levels }: { levels: Level[] }) {
  return (
    <svg className="cv-map" viewBox="0 0 330 304" role="group" aria-label="6 levels">
      {EDGES.map(([a, b]) => (
        <path key={b} d={`M${NODES[a]}L${NODES[b]}`} />
      ))}
      {NODES.map(([x, y], i) => (
        <Stop key={i} levels={levels} i={i}>
          <circle cx={x} cy={y} r="37" fill={FILL[i]} />
          <text x={x} y={y + 11} textAnchor="middle">
            {i + 1}
          </text>
        </Stop>
      ))}
    </svg>
  );
}

const CHAIN = [[56, 60], [165, 60], [274, 60], [274, 210], [165, 210], [56, 210]];
const ARROWS = "M97 60H118M108 49L119 60L108 71M206 60H227M217 49L228 60L217 71M274 101V163M263 153L274 164L285 153M233 210H212M222 199L211 210L222 221M124 210H103M113 199L102 210L113 221";

export function LevelChain({ levels }: { levels: Level[] }) {
  return (
    <svg className="cv-map" viewBox="0 0 330 270" role="group" aria-label="6 levels">
      <path d={ARROWS} />
      {CHAIN.map(([x, y], i) => (
        <Stop key={i} levels={levels} i={i}>
          <rect x={x - 38} y={y - 38} width="76" height="76" rx="18" fill={["#FF6A1A", "#FFCB3D", "#fff"][i % 3]} />
          <text x={x} y={y + 12} textAnchor="middle">
            {i + 1}
          </text>
        </Stop>
      ))}
    </svg>
  );
}
