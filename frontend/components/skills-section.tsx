"use client";

import {
  Bot,
  Cpu,
  Database,
  Layout,
  Server,
  Terminal,
} from "lucide-react";
import { FadeIn } from "./motion-primitives";
import type { SkillGroup } from "@/types/portfolio";

const ICON_MAP = {
  frontend: Layout,
  backend: Server,
  database: Database,
  ai: Bot,
  industrial: Cpu,
  devops: Terminal,
} as const;

export function SkillsSection({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {groups.map((group, idx) => {
        const Icon = ICON_MAP[group.icon];
        return (
          <FadeIn key={group.id} delay={idx * 0.04} className="h-full">
            <div className="surface-card p-6 h-full flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-accent border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground tracking-tight">
                    {group.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-secondary/90 text-secondary-foreground border border-border hover:border-primary/40 hover:text-primary transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        );
      })}
    </div>
  );
}
