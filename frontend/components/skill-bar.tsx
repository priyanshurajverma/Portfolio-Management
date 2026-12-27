"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export type SkillAccent = "blue" | "emerald" | "indigo" | "amber";

interface SkillBarProps {
  name: string;
  level: number; // 0 to 100
  tier?: string;
  note?: string;
  usedIn?: string[];
  accent?: SkillAccent;
  index: number;
  showPercent?: boolean;
}

const ACCENT_STYLES: Record<
  SkillAccent,
  {
    bar: string;
    dot: string;
    badge: string;
    chipHover: string;
  }
> = {
  blue: {
    bar: "from-[#1a73e8] via-[#4285f4] to-[#60a5fa]",
    dot: "bg-[#1a73e8]",
    badge: "bg-blue-50 text-[#174ea6] border-blue-200/70",
    chipHover: "hover:border-blue-200 hover:bg-blue-50/70 hover:text-[#174ea6]",
  },
  emerald: {
    bar: "from-[#0f9d58] via-[#34a853] to-[#4ade80]",
    dot: "bg-[#0f9d58]",
    badge: "bg-emerald-50 text-[#137333] border-emerald-200/70",
    chipHover: "hover:border-emerald-200 hover:bg-emerald-50/70 hover:text-[#137333]",
  },
  indigo: {
    bar: "from-[#4f46e5] via-[#6366f1] to-[#818cf8]",
    dot: "bg-[#4f46e5]",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
    chipHover: "hover:border-indigo-200 hover:bg-indigo-50/70 hover:text-indigo-700",
  },
  amber: {
    bar: "from-[#d97706] via-[#f59e0b] to-[#fbbf24]",
    dot: "bg-[#d97706]",
    badge: "bg-amber-50 text-amber-800 border-amber-200/70",
    chipHover: "hover:border-amber-200 hover:bg-amber-50/70 hover:text-amber-800",
  },
};

function deriveTier(level: number): string {
  if (level >= 92) return "Expert";
  if (level >= 85) return "Advanced";
  if (level >= 75) return "Proficient";
  return "Working";
}

export function SkillBar({
  name,
  level,
  tier,
  note,
  usedIn,
  accent = "blue",
  index,
  showPercent = false,
}: SkillBarProps) {
  const [hovered, setHovered] = useState(false);
  const styles = ACCENT_STYLES[accent];
  const resolvedTier = tier || deriveTier(level);
  const clamped = Math.max(0, Math.min(100, level));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group rounded-xl p-3 -mx-3 transition-colors duration-200 hover:bg-slate-50/90"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${styles.dot}`} />
            <span className="text-[14px] font-semibold text-slate-900 truncate">
              {name}
            </span>
          </div>
          {note && (
            <p className="text-xs text-slate-500 mt-0.5 pl-3.5 leading-relaxed">
              {note}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showPercent ? (
            <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-md">
              {clamped}%
            </span>
          ) : (
            <span
              className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${styles.badge}`}
            >
              {resolvedTier}
            </span>
          )}
        </div>
      </div>

      {/* Track + crisp animated bar */}
      <div className="pl-3.5">
        <div
          className="relative h-2 w-full rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/70 overflow-hidden"
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${name} proficiency`}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: clamped / 100 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.85,
              delay: 0.1 + index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "left" }}
            className={`h-full w-full rounded-full bg-gradient-to-r ${styles.bar} ${
              hovered ? "skill-shimmer" : ""
            }`}
          />
          {/* Subtle segmented tick marks for an engineering-instrument feel */}
          <div className="pointer-events-none absolute inset-0 flex justify-evenly">
            <span className="h-full w-px bg-white/60" />
            <span className="h-full w-px bg-white/60" />
            <span className="h-full w-px bg-white/60" />
          </div>
        </div>

        {/* Applied-in project tags */}
        {usedIn && usedIn.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Used in
            </span>
            {usedIn.map((proj) => (
              <span
                key={proj}
                className={`text-[11px] px-1.5 py-0.5 rounded-md bg-white border border-slate-200/80 text-slate-600 transition-colors ${styles.chipHover}`}
              >
                {proj}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
