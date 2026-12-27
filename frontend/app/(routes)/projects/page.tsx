import { PROJECTS } from "@/data/portfolio";
import { ProjectsExplorer } from "@/components/projects-explorer";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects",
  description:
    "Explore Priyanshu Raj's software engineering case studies spanning EHS & Permit to Work, Industrial IoT, AI automation, and live web platforms.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="py-12 md:py-16 space-y-10">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
          Projects &amp; Case Studies
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Built Systems &amp; Work
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Filter by domain or search by technology. Internal and experimental projects are clearly labeled.
        </p>
      </header>

      <ProjectsExplorer projects={PROJECTS} />
    </div>
  );
}
