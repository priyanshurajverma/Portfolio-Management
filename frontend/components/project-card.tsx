"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { useState } from "react";
import type { ProjectCaseStudy } from "@/types/portfolio";

const STATUS_STYLE: Record<ProjectCaseStudy["status"], string> = {
  Live: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  "In Development": "bg-amber-500/10 text-amber-400 border-amber-500/25",
  Experimental: "bg-sky-500/10 text-sky-400 border-sky-500/25",
  Internal: "bg-slate-500/15 text-slate-300 border-slate-400/25",
};

const LIGHT_SAFE_STATUS: Record<ProjectCaseStudy["status"], string> = {
  Live: "dark:text-emerald-400",
  "In Development": "dark:text-amber-400",
  Experimental: "dark:text-sky-400",
  Internal: "dark:text-slate-300",
};

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group surface-card overflow-hidden flex flex-col h-full hover:-translate-y-0.5">
      {/* Thumbnail */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary block"
      >
        {project.image && !imgError ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary px-6 text-center">
            <span className="font-mono text-xs text-muted-foreground">
              {project.title}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border backdrop-blur-md ${STATUS_STYLE[project.status]} ${LIGHT_SAFE_STATUS[project.status]}`}
          >
            {project.status}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-background/80 text-foreground border border-border backdrop-blur-md">
            {project.category}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              {project.kind}
            </span>
          </div>
          <Link href={`/projects/${project.slug}`}>
            <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground border border-border"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-secondary/50 text-muted-foreground border border-border">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:opacity-80 transition-opacity"
          >
            View Case Study
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                className="h-8 w-8 rounded-lg border border-border bg-secondary/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live website`}
                className="h-8 px-2.5 rounded-lg border border-border bg-secondary/60 inline-flex items-center gap-1 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
              >
                Live <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
