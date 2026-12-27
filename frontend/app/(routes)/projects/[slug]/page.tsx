import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { getProjectBySlug, PROJECTS } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      description: "Requested project case study could not be found.",
      path: `/projects/${slug}`,
    });
  }
  return buildMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="py-10 md:py-14 max-w-4xl mx-auto space-y-12">
      {/* Back */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to projects
      </Link>

      {/* Hero Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-accent text-primary border border-primary/25">
            {project.category}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary border border-border text-foreground">
            {project.status}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-secondary/60 border border-border text-muted-foreground">
            {project.kind}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90"
            >
              Visit Live Site <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-border bg-surface hover:border-primary/40 text-foreground"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          )}
        </div>
      </header>

      {/* Cover Image */}
      {project.image && (
        <figure className="space-y-2">
          <div className="rounded-2xl border border-border bg-secondary overflow-hidden aspect-[16/9]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {project.imageNote && (
            <figcaption className="text-xs font-mono text-muted-foreground">
              Note: {project.imageNote}
            </figcaption>
          )}
        </figure>
      )}

      {/* 1. Overview */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-foreground">1. Overview</h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {project.overview}
        </p>
      </section>

      {/* 2 & 3. Problem Statement + Solution */}
      <div className="grid md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-border bg-surface p-6 space-y-3">
          <h2 className="text-lg font-bold text-foreground">
            2. Problem Statement
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.problemStatement}
          </p>
        </section>

        <section className="rounded-2xl border border-primary/25 bg-accent/30 p-6 space-y-3">
          <h2 className="text-lg font-bold text-foreground">3. Solution</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.solution}
          </p>
        </section>
      </div>

      {/* 4. Architecture */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">4. Architecture</h2>
        {project.architecture ? (
          <ArchitectureDiagram
            summary={project.architecture.summary}
            flow={project.architecture.flow}
          />
        ) : (
          <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted-foreground">
            Modular frontend-to-API web architecture structured around clear component boundaries, responsive UI states, and clean deployment configuration.
          </div>
        )}
      </section>

      {/* 5. Technology Stack */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">5. Technology Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-surface border border-border text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* 6. Key Features & 7. My Contribution */}
      <div className="grid md:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" /> 6. Key Features
          </h2>
          <ul className="space-y-2.5">
            {project.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-surface p-6 space-y-4">
          <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
            <Wrench className="w-5 h-5 text-primary" /> 7. My Contribution
          </h2>
          <ul className="space-y-2.5">
            {project.myContribution.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 8. Challenges */}
      <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-foreground">8. Challenges</h2>
        <ul className="space-y-2.5">
          {project.challenges.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 9. Screenshots */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">9. Screenshots</h2>
        {project.screenshots && project.screenshots.length > 0 ? (
          <div className="grid gap-6">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="space-y-2">
                <div className="rounded-2xl border border-border overflow-hidden bg-secondary">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="text-xs text-muted-foreground">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-6 text-sm text-muted-foreground">
            Additional verified screenshots are not published for this project (internal or in active development).
          </div>
        )}
      </section>

      {/* 10. Future Improvements */}
      <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-primary" /> 10. Future Improvements
        </h2>
        <ul className="space-y-2.5">
          {project.futureImprovements.map((imp) => (
            <li key={imp} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
              <span>{imp}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
