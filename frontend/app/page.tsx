"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Layers,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectCard, type ProjectItem } from "@/components/project-card";
import { SkillsShowcase, type SkillCategory } from "@/components/skills-showcase";
import portfolioData from "@/data/data.json";

const metrics = [
  { label: "Shipped & Active Projects", value: "10+", sub: "Full-stack & AI utilities", icon: Layers },
  { label: "Live Production Apps", value: "6", sub: "Serving real users online", icon: Rocket },
  { label: "Core Tech Stack", value: "16+", sub: "Frontend, APIs, SQL, Cloud", icon: Code2 },
  { label: "Diploma Academic Score", value: "8.9", sub: "CGPA (CSE, 2025)", icon: Zap },
];

const codeLines = [
  { num: "01", text: <><span className="text-indigo-600">export const</span> <span className="text-slate-900">engineer</span> = {"{"}</> },
  { num: "02", text: <>&nbsp;&nbsp;name: <span className="text-emerald-700">&quot;Priyanshu Raj&quot;</span>,</> },
  { num: "03", text: <>&nbsp;&nbsp;role: <span className="text-emerald-700">&quot;Full Stack Software Engineer&quot;</span>,</> },
  { num: "04", text: <>&nbsp;&nbsp;focus: [</> },
  { num: "05", text: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#1a73e8]">&quot;Next.js&quot;</span>, <span className="text-[#1a73e8]">&quot;TypeScript&quot;</span>,</> },
  { num: "06", text: <>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#1a73e8]">&quot;FastAPI&quot;</span>, <span className="text-[#1a73e8]">&quot;MySQL / PostgreSQL&quot;</span></> },
  { num: "07", text: <>&nbsp;&nbsp;],</> },
  { num: "08", text: <>&nbsp;&nbsp;building: <span className="text-amber-700">&quot;Warehouse Management System&quot;</span>,</> },
  { num: "09", text: <>&nbsp;&nbsp;openToWork: <span className="text-indigo-600">true</span></> },
  { num: "10", text: <>{"}"};</> },
];

export default function Home() {
  const [projects, setProjects] = useState<ProjectItem[]>(portfolioData.projects as ProjectItem[]);
  const [skills, setSkills] = useState<SkillCategory[]>(portfolioData.skills as SkillCategory[]);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects) setProjects(data.projects);
        if (data?.skills) setSkills(data.skills);
      })
      .catch(() => {});
  }, []);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="flex flex-col gap-24 md:gap-28 pb-10">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center pt-6 md:pt-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-medium text-slate-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0f9d58] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0f9d58]" />
            </span>
            <span>Open to Full Stack &amp; SWE Opportunities</span>
            <span className="text-slate-300">•</span>
            <span className="font-mono text-[#1a73e8]">2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
            Building scalable{" "}
            <span className="google-gradient-text">web platforms</span> &amp;
            clean systems.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Hi, I&apos;m <strong className="font-semibold text-slate-900">Priyanshu Raj</strong> — a
            Full Stack Software Engineer turning complex business workflows into fast,
            reliable products with{" "}
            <span className="font-mono text-[15px] text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">
              Next.js
            </span>
            ,{" "}
            <span className="font-mono text-[15px] text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded-md">
              FastAPI
            </span>
            , and relational SQL databases.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button size="lg" className="rounded-full px-6 shadow-sm" asChild>
              <Link href="/projects">
                Explore Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-6 bg-white hover:bg-slate-50"
              asChild
            >
              <a href="/resume.pdf" download="Priyanshu_Raj_Resume.pdf">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="rounded-full px-5 text-slate-700"
              asChild
            >
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>

          {/* Social Row */}
          <div className="flex items-center gap-3 pt-3">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Connect
            </span>
            <div className="h-px w-6 bg-slate-200" />
            <a
              href="https://github.com/priyanshurajverma?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="p-2.5 rounded-full bg-white border border-slate-200/90 text-slate-700 hover:text-slate-900 hover:border-slate-300 hover:-translate-y-0.5 transition-all shadow-xs"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshu-raj-ba9828291/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="p-2.5 rounded-full bg-white border border-slate-200/90 text-slate-700 hover:text-[#1a73e8] hover:border-blue-200 hover:-translate-y-0.5 transition-all shadow-xs"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:rajpriyanshu07sep@gmail.com"
              aria-label="Email Priyanshu"
              className="p-2.5 rounded-full bg-white border border-slate-200/90 text-slate-700 hover:text-[#1a73e8] hover:border-blue-200 hover:-translate-y-0.5 transition-all shadow-xs"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Interactive IDE Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Floating subtle badge top-right */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60 absolute -top-4 -right-3 z-20 text-xs font-medium text-slate-800"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#1a73e8]" />
            <span>6 Live Production Apps</span>
          </motion.div>

          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] overflow-hidden">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-200/80">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500">
                <Terminal className="w-3 h-3" /> profile.config.ts
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-50 text-[#174ea6] border border-blue-200/70">
                TS
              </span>
            </div>

            {/* Code Lines */}
            <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto bg-white">
              {codeLines.map((line, i) => (
                <motion.div
                  key={line.num}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.045, duration: 0.3 }}
                  className="flex gap-4 hover:bg-slate-50/90 -mx-2 px-2 rounded"
                >
                  <span className="text-slate-300 select-none tabular-nums w-5 shrink-0">
                    {line.num}
                  </span>
                  <span className="text-slate-700 whitespace-nowrap">{line.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Footer status bar */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0f9d58]" />
                main • Ready
              </span>
              <span>B.Tech CSE · MDU</span>
            </div>
          </div>

          {/* Floating bottom-left pill */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-slate-200/90 shadow-lg shadow-slate-200/60 absolute -bottom-4 -left-4 z-20 text-xs font-medium text-slate-800"
          >
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>Building: WMS Platform</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Impact Metrics Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 hover:border-blue-200 hover:shadow-md hover:shadow-blue-100/40 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 tabular-nums">
                  {m.value}
                </span>
                <div className="p-2 rounded-xl bg-blue-50 text-[#1a73e8] border border-blue-100">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-sm font-semibold text-slate-900">{m.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{m.sub}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Featured Projects */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-[#1a73e8]">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Featured Projects
            </h2>
            <p className="text-slate-600 max-w-xl text-sm sm:text-base">
              Real production platforms, AI tools, and active systems engineering builds.
            </p>
          </div>
          <Button variant="outline" className="rounded-full bg-white self-start sm:self-auto" asChild>
            <Link href="/projects">
              View All {projects.length} Projects <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id || project.title}
              {...project}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Technical Skills Preview */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-[#1a73e8]">
              Engineering Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Technical Skills
            </h2>
            <p className="text-slate-600 max-w-xl text-sm sm:text-base">
              Structured across frontend systems, API engineering, data modeling, and deployment tooling.
            </p>
          </div>
          <Button variant="outline" className="rounded-full bg-white self-start sm:self-auto" asChild>
            <Link href="/skills">
              Full Skill Matrix <ArrowUpRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <SkillsShowcase skills={skills} compact />
      </section>

      {/* CTA Banner */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-12 md:p-14"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#1a73e8]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0f9d58]/20 blur-3xl" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-300">
              <Sparkles className="w-3.5 h-3.5" /> Let&apos;s build something great
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Looking for a developer who ships end-to-end?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Available for full-stack software engineering internships, freelance web platforms, and collaborative product builds.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button
              size="lg"
              className="rounded-full bg-white text-slate-900 hover:bg-slate-100 px-6"
              asChild
            >
              <Link href="/contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-slate-700 bg-transparent text-white hover:bg-slate-800 hover:text-white px-6"
              asChild
            >
              <Link href="/resume">View Resume</Link>
            </Button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
