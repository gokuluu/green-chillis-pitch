"use client";

import { motion, useReducedMotion } from "framer-motion";

// Abstract network of nodes + routing lines — the hero's signature visual.
// Represents GC's operating layer connecting institutions to South Asian /
// Southeast Asian markets. Purely decorative/abstract — not a literal map.
const nodes = [
  { x: 12, y: 30 },
  { x: 28, y: 12 },
  { x: 46, y: 24 },
  { x: 50, y: 52 },
  { x: 68, y: 18 },
  { x: 74, y: 44 },
  { x: 86, y: 30 },
  { x: 90, y: 62 },
  { x: 62, y: 70 },
  { x: 34, y: 66 },
];

const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [4, 6],
  [4, 5],
  [5, 6],
  [6, 7],
  [3, 8],
  [8, 5],
  [3, 9],
  [1, 9],
];

export function NetworkField({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <svg
      viewBox="0 0 100 80"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="presentation"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => {
        const from = nodes[a];
        const to = nodes[b];
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="var(--gc-green-deep)"
            strokeWidth={0.15}
            initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
            animate={reduce ? undefined : { pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 1.4, delay: 0.3 + i * 0.06, ease: "easeOut" }}
          />
        );
      })}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i === 3 ? 0.9 : 0.5}
          fill={i === 3 ? "var(--gc-gold)" : "var(--gc-green-bright)"}
          initial={reduce ? undefined : { scale: 0, opacity: 0 }}
          animate={reduce ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 + i * 0.05 }}
        />
      ))}
    </svg>
  );
}
