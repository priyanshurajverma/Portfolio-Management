"use client";

import { useAnalytics } from "@/hooks/useAnalytics";
import { ProjectCard, type ProjectItem } from "@/components/project-card";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/data.json";

const CATEGORIES = ["All", "Featured", "Production", "AI & Tools", "Systems"];

function isValidUrl(url?: string): boolean {
  if (!url) return false;
  return url.trim() !== "" && url.trim() !== "#";
}

export default function ProjectsPage() {
  useAnalytics();

  const [projects, setProjects] = useState<ProjectItem[]>(
    portfolioData.projects as ProjectItem[]
  );
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects) {
          setProjects(data.projects);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === "All"
          ? true
          : selectedCategory === "Featured"
          ? Boolean(p.featured)
          : p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [projects, selectedCategory, query]);

  return (
    <div className="max-w-6xl mx-auto py-8 sm:py-12 space-y-10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f0fe] text-[#174ea6] border border-blue-200/80 text-xs font-mono font-medium">
          <FolderGit2 className="w-3.5 h-3.5" /> Engineering Portfolio
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Featured <span className="google-gradient-text">Projects</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
          Production web platforms, AI utility suites, and scalable systems architecture — click any card for highlights.
        </p>
      </motion.header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200/90 rounded-full shadow-xs w-fit max-w-full">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  active ? "text-[#174ea6]" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#e8f0fe] border border-blue-200/80"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full pl-10 pr-9 py-2 text-sm bg-white border border-slate-200/90 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs font-mono text-slate-500">
        Showing {filtered.length} of {projects.length} projects
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 rounded-2xl bg-white border border-slate-200/90 space-y-3">
          <p className="text-slate-600 font-medium">No projects matched your filter.</p>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id || project.title}
                {...project}
                index={index}
                onInspect={setActiveProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Case Study Quick-View Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-white/90 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer shadow-xs"
              >
                <X className="w-4 h-4" />
              </button>

              {activeProject.image && (
                <div className="aspect-[16/8] w-full bg-slate-100 border-b border-slate-200 overflow-hidden shrink-0">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  {activeProject.status && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-[#137333] border border-emerald-200/80">
                      {activeProject.status}
                    </span>
                  )}
                  {activeProject.category && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200/80">
                      {activeProject.category}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                    {activeProject.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {activeProject.description}
                  </p>
                </div>

                {activeProject.highlights && activeProject.highlights.length > 0 && (
                  <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Key Engineering Highlights
                    </h3>
                    <ul className="space-y-2">
                      {activeProject.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#0f9d58] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-50 text-[#174ea6] border border-blue-200/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100">
                  {isValidUrl(activeProject.demoUrl) && (
                    <Button className="rounded-full" asChild>
                      <a
                        href={activeProject.demoUrl}
                        target={activeProject.demoUrl?.startsWith("/") ? "_self" : "_blank"}
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" /> Open Live Site
                      </a>
                    </Button>
                  )}
                  {isValidUrl(activeProject.repoUrl) && (
                    <Button variant="outline" className="rounded-full" asChild>
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" /> View Source
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
