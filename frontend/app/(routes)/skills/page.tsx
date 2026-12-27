"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { SkillsShowcase, type SkillCategory } from "@/components/skills-showcase";
import portfolioData from "@/data/data.json";

export default function SkillsPage() {
  useAnalytics();

  const [skills, setSkills] = useState<SkillCategory[]>(
    portfolioData.skills as SkillCategory[]
  );

  useEffect(() => {
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.skills && Array.isArray(data.skills)) {
          setSkills(data.skills);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-12 space-y-10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f0fe] text-[#174ea6] border border-blue-200/80 text-xs font-mono font-medium">
          <Code2 className="w-3.5 h-3.5" /> Technical Capabilities
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Technical <span className="google-gradient-text">Skills</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          An engineering-first breakdown of the technologies I use to design, build, and ship production web platforms — mapped directly to real projects.
        </p>
      </motion.header>

      <SkillsShowcase skills={skills} />
    </div>
  );
}
