"use client";

import { motion, useReducedMotion } from "framer-motion";

const orbTransitions = [
  {
    duration: 16,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  },
  {
    duration: 20,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  },
  {
    duration: 14,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
  },
];

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(16,185,129,0.12),transparent_42%),radial-gradient(circle_at_78%_12%,rgba(59,130,246,0.12),transparent_40%),radial-gradient(circle_at_52%_88%,rgba(139,92,246,0.12),transparent_48%)]" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-emerald-300/30 blur-[110px]"
        animate={{ x: [-30, 40, -20], y: [0, 30, -15], scale: [1, 1.15, 0.95] }}
        transition={orbTransitions[0]}
      />
      <motion.div
        className="absolute right-[-6rem] top-[-2rem] h-80 w-80 rounded-full bg-sky-300/30 blur-[120px]"
        animate={{ x: [0, -50, 25], y: [-20, 20, -15], scale: [0.95, 1.08, 1] }}
        transition={orbTransitions[1]}
      />
      <motion.div
        className="absolute bottom-[-8rem] left-1/3 h-72 w-72 rounded-full bg-violet-300/30 blur-[120px]"
        animate={{ x: [0, 60, -15], y: [10, -20, 10], scale: [1, 1.12, 0.92] }}
        transition={orbTransitions[2]}
      />
      <div className="absolute inset-0 radial-grid opacity-50" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(246,248,255,0.9)_0%,rgba(246,248,255,0.88)_58%,rgba(246,248,255,0.96)_100%)]" />
    </div>
  );
}
