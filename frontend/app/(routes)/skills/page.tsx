import { SKILL_GROUPS, CURRENTLY_EXPLORING } from "@/data/portfolio";
import { SkillsSection } from "@/components/skills-section";
import { buildMetadata } from "@/lib/seo";
import { Compass } from "lucide-react";

export const metadata = buildMetadata({
  title: "Technical Skills",
  description:
    "Technical expertise of Priyanshu Raj across Frontend, Backend, Databases, AI & Automation, Industrial Digitalization, and DevOps.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <div className="py-12 md:py-16 space-y-14">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
          Technical Expertise
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Skills &amp; Technologies
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Technologies I work with across web platforms, backend APIs, databases, AI automation, industrial digitalization, and Linux server deployment — organized cleanly without fabricated percentages.
        </p>
      </header>

      <SkillsSection groups={SKILL_GROUPS} />

      <section className="space-y-6 pt-4 border-t border-border">
        <div className="space-y-1">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
            Currently Exploring
          </p>
          <h2 className="text-2xl font-bold text-foreground">
            Active Learning Focus
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CURRENTLY_EXPLORING.map((item) => (
            <div key={item.title} className="surface-card p-5 space-y-2">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Compass className="w-4 h-4 text-primary shrink-0" />
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
