import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Experience",
  description:
    "Professional experience and education of Priyanshu Raj — Software Developer in Digitalization at PPAP Automotive.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="py-12 md:py-16 space-y-14 max-w-4xl mx-auto">
      <header className="space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
          Experience &amp; Education
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Career Timeline
        </h1>
        <p className="text-base text-muted-foreground max-w-2xl">
          Verified professional experience and academic background. Personal and experimental projects are documented separately under Projects.
        </p>
      </header>

      {/* Professional Experience */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" /> Professional Experience
        </h2>
        <div className="space-y-6 border-l border-border pl-6">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id} className="relative rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
              <span className="absolute -left-[31px] top-8 h-3 w-3 rounded-full bg-primary ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <p className="text-sm font-medium text-primary">
                    {exp.company} {exp.department ? `· ${exp.department}` : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
                  <span className="px-2.5 py-1 rounded bg-secondary border border-border">
                    {exp.period}
                  </span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {exp.summary}
              </p>
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Focus Areas
                </p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {exp.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2 text-sm text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary border border-border text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-6">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" /> Education
        </h2>
        <div className="space-y-6 border-l border-border pl-6">
          {EDUCATION.map((edu) => (
            <div key={edu.id} className="relative rounded-2xl border border-border bg-surface p-6 space-y-3">
              <span className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-muted-foreground ring-4 ring-background" />
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{edu.role}</h3>
                  <p className="text-sm text-primary font-medium">{edu.company}</p>
                </div>
                <span className="text-xs font-mono text-muted-foreground bg-secondary border border-border px-2.5 py-1 rounded self-start">
                  {edu.period}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {edu.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-0.5 rounded bg-secondary border border-border text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
