"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { ProjectCard } from "./project-card";
import type { ProjectCaseStudy, ProjectCategory } from "@/types/portfolio";

const FILTER_OPTIONS: ("All" | "Featured" | ProjectCategory)[] = [
  "All",
  "Featured",
  "Enterprise Software",
  "Industrial & IIoT",
  "AI & Automation",
  "Web Platform",
  "Developer Tools",
];

export function ProjectsExplorer({ projects }: { projects: ProjectCaseStudy[] }) {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const catMatch =
        category === "All"
          ? true
          : category === "Featured"
          ? p.featured
          : p.category === category;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [projects, category, query]);

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = category === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => setCategory(opt)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "text-primary border-primary/40 bg-accent"
                    : "text-muted-foreground border-border bg-surface hover:text-foreground hover:border-border"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by project or stack..."
            aria-label="Search projects"
            className="w-full pl-9 pr-8 py-2 rounded-lg text-sm bg-surface border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="text-xs font-mono text-muted-foreground">
        Showing {filtered.length} of {projects.length} projects
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center space-y-3">
          <p className="text-foreground font-medium">No matching projects found.</p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold border border-border bg-secondary hover:border-primary/40 text-foreground cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.24 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
