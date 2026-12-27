"use client";

import { Button } from "@/components/ui/button";
import { ArrowUpRight, ExternalLink, Github, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export interface ProjectItem {
  id?: string;
  title: string;
  description: string;
  category?: string;
  status?: string;
  featured?: boolean;
  highlights?: string[];
  tags: string[];
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}

interface ProjectCardProps extends ProjectItem {
  index: number;
  onInspect?: (project: ProjectItem) => void;
}

function isValidUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed !== "" && trimmed !== "#";
}

function getStatusBadge(status?: string) {
  switch (status) {
    case "Live":
      return {
        label: "Live",
        classes: "bg-emerald-50 text-[#137333] border-emerald-200/80",
        dot: "bg-[#0f9d58]",
        pulse: true,
      };
    case "In Progress":
      return {
        label: "Building",
        classes: "bg-amber-50 text-amber-800 border-amber-200/80",
        dot: "bg-amber-500",
        pulse: true,
      };
    default:
      return {
        label: status || "Shipped",
        classes: "bg-slate-100 text-slate-700 border-slate-200/80",
        dot: "bg-slate-400",
        pulse: false,
      };
  }
}

export function ProjectCard({
  id,
  title,
  description,
  category,
  status,
  featured,
  highlights,
  tags,
  image,
  demoUrl,
  repoUrl,
  index,
  onInspect,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const hasDemo = isValidUrl(demoUrl);
  const hasRepo = isValidUrl(repoUrl);
  const badge = getStatusBadge(status);

  const projectData: ProjectItem = {
    id,
    title,
    description,
    category,
    status,
    featured,
    highlights,
    tags,
    image,
    demoUrl,
    repoUrl,
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col h-full shadow-[0_1px_2px_rgba(15,23,42,0.03)] hover:border-blue-200/90 hover:shadow-[0_20px_44px_-22px_rgba(26,115,232,0.22)] hover:-translate-y-1 transition-all duration-300"
    >
      {/* Thumbnail */}
      <div
        onClick={() => onInspect?.(projectData)}
        className={`relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-100 ${
          onInspect ? "cursor-pointer" : ""
        }`}
      >
        {image && !imgError ? (
          <img
            src={image}
            alt={title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50/50 to-slate-100 flex items-center justify-center">
            <span className="font-mono text-xs text-slate-400">{title}</span>
          </div>
        )}

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border backdrop-blur-md shadow-xs ${badge.classes}`}
          >
            <span className="relative flex h-1.5 w-1.5">
              {badge.pulse && (
                <span
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${badge.dot}`}
                />
              )}
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${badge.dot}`} />
            </span>
            {badge.label}
          </span>

          {category && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-white/90 text-slate-700 border border-slate-200/80 backdrop-blur-md">
              {category}
            </span>
          )}
        </div>

        {/* Hover subtle veil */}
        {onInspect && (
          <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors flex items-end justify-end p-3">
            <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-1 text-xs font-medium bg-white/95 text-slate-900 px-3 py-1.5 rounded-full shadow-md">
              View Details <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#1a73e8] transition-colors">
            {title}
          </h3>
          {featured && (
            <Sparkles className="w-4 h-4 text-[#1a73e8] shrink-0 mt-1" aria-label="Featured project" />
          )}
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-3">
          {description}
        </p>

        {highlights && highlights.length > 0 && (
          <div className="mb-4 space-y-1.5 text-xs text-slate-500">
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0f9d58] shrink-0 mt-0.5" />
              <span className="line-clamp-1">{highlights[0]}</span>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/80"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions (never renders dead '#' buttons) */}
        <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
          {hasDemo && (
            <Button variant="default" size="sm" asChild className="flex-1 rounded-full">
              <a
                href={demoUrl}
                target={demoUrl?.startsWith("/") ? "_self" : "_blank"}
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-3.5 w-3.5 mr-1.5" /> Live Demo
              </a>
            </Button>
          )}
          {hasRepo && (
            <Button
              variant={hasDemo ? "outline" : "default"}
              size="sm"
              asChild
              className="flex-1 rounded-full"
            >
              <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-3.5 w-3.5 mr-1.5" /> Source
              </a>
            </Button>
          )}
          {!hasDemo && !hasRepo && onInspect && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onInspect(projectData)}
              className="flex-1 rounded-full"
            >
              Case Study <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
