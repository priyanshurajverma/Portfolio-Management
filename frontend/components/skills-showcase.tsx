"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cloud,
  Database,
  Layout,
  Server,
  Sparkles,
  Grid2x2,
  List,
  CheckCircle2,
} from "lucide-react";
import { SkillBar, type SkillAccent } from "@/components/skill-bar";

export interface SkillItem {
  name: string;
  level: number;
  tier?: string;
  note?: string;
  usedIn?: string[];
}

export interface SkillCategory {
  category: string;
  subtitle?: string;
  icon?: string;
  accent?: SkillAccent;
  items: SkillItem[];
}

const ICON_MAP = {
  layout: Layout,
  server: Server,
  database: Database,
  cloud: Cloud,
} as const;

const ICON_BG: Record<SkillAccent, string> = {
  blue: "bg-blue-50 text-[#1a73e8] border-blue-200/70",
  emerald: "bg-emerald-50 text-[#0f9d58] border-emerald-200/70",
  indigo: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  amber: "bg-amber-50 text-amber-600 border-amber-200/70",
};

const PILL_DOT: Record<SkillAccent, string> = {
  blue: "bg-[#1a73e8]",
  emerald: "bg-[#0f9d58]",
  indigo: "bg-indigo-500",
  amber: "bg-amber-500",
};

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top, visible: true });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, visible: false }))}
      className={`relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-blue-200/90 hover:shadow-[0_16px_40px_-20px_rgba(26,115,232,0.18)] transition-all duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.visible ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(26, 115, 232, 0.06), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

const CORE_STACK = [
  "Next.js",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "FastAPI",
  "Python",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "Docker",
  "Framer Motion",
  "Git",
];

export function SkillsShowcase({
  skills,
  compact = false,
}: {
  skills: SkillCategory[];
  compact?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<"bars" | "matrix">("bars");
  const [showPercent, setShowPercent] = useState(false);

  const categories = ["All", ...skills.map((s) => s.category)];
  const visibleSections =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const totalSkills = skills.reduce((sum, s) => sum + s.items.length, 0);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Filter Pills with spring layoutId */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/90 border border-slate-200/90 rounded-full shadow-xs w-fit max-w-full">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  active ? "text-[#174ea6]" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "home-skill-tab" : "skills-page-tab"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#e8f0fe] border border-blue-200/80"
                  />
                )}
                <span className="relative z-10">
                  {cat === "All" ? `All Domains (${totalSkills})` : cat.split(" & ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 self-start lg:self-auto">
          {viewMode === "bars" && (
            <button
              onClick={() => setShowPercent((v) => !v)}
              className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-slate-200/90 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors cursor-pointer"
            >
              {showPercent ? "Show Tiers" : "Show %"}
            </button>
          )}
          <div className="inline-flex items-center p-1 bg-white border border-slate-200/90 rounded-full">
            <button
              onClick={() => setViewMode("bars")}
              aria-label="Detailed bars view"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === "bars"
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode("matrix")}
              aria-label="Compact matrix view"
              className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                viewMode === "matrix"
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <Grid2x2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedCategory}-${viewMode}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={`grid gap-6 ${
            visibleSections.length === 1
              ? "grid-cols-1 max-w-3xl mx-auto"
              : "md:grid-cols-2"
          }`}
        >
          {visibleSections.map((section, secIndex) => {
            const accent: SkillAccent = section.accent || "blue";
            const Icon =
              ICON_MAP[(section.icon as keyof typeof ICON_MAP) || "layout"] ||
              Layout;

            return (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: secIndex * 0.08, duration: 0.4 }}
              >
                <SpotlightCard className="p-6 sm:p-7 h-full">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`p-2.5 rounded-xl border shrink-0 ${ICON_BG[accent]}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-slate-900">
                          {section.category}
                        </h3>
                        {section.subtitle && (
                          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            {section.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-500 bg-slate-50 border border-slate-200/80 px-2.5 py-1 rounded-full shrink-0 tabular-nums">
                      {section.items.length} skills
                    </span>
                  </div>

                  {/* Body */}
                  {viewMode === "bars" ? (
                    <div className="space-y-1">
                      {section.items.map((skill, idx) => (
                        <SkillBar
                          key={skill.name}
                          name={skill.name}
                          level={skill.level}
                          tier={skill.tier}
                          note={skill.note}
                          usedIn={compact ? undefined : skill.usedIn}
                          accent={accent}
                          index={idx}
                          showPercent={showPercent}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2.5">
                      {section.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="group flex flex-col gap-1 px-3.5 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:border-blue-200 hover:shadow-xs transition-all min-w-[140px] flex-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${PILL_DOT[accent]}`}
                              />
                              {skill.name}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 pl-3">
                            <span>{skill.tier || "Proficient"}</span>
                            <span className="font-mono tabular-nums text-slate-400">
                              {skill.level}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Production Stack Ribbon */}
      {!compact && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-1 max-w-sm">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium uppercase tracking-wider text-[#1a73e8]">
              <Sparkles className="w-3.5 h-3.5" /> Daily Engineering Stack
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Built for production reliability
            </h3>
            <p className="text-sm text-slate-500">
              Every tier above reflects shipped web platforms, REST APIs, and active systems engineering.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/70 hover:text-[#174ea6] transition-colors"
              >
                <CheckCircle2 className="w-3 h-3 text-[#0f9d58]" />
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
