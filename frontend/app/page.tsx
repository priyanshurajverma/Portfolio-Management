import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Clock,
  Compass,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  CURRENTLY_EXPLORING,
  ENGINEERING_APPROACH,
  EXPERIENCE,
  PLANNED_ARTICLES,
  PROFILE,
  PROJECTS,
  PUBLISHED_BLOGS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { getGitHubData } from "@/lib/github";
import { SITE_URL } from "@/lib/seo";
import { FadeIn, SectionHeader } from "@/components/motion-primitives";
import { ProjectCard } from "@/components/project-card";
import { SkillsSection } from "@/components/skills-section";
import { GitHubSection } from "@/components/github-section";

export const revalidate = 3600;

export default async function HomePage() {
  const github = await getGitHubData();
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentExp = EXPERIENCE[0];

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url: SITE_URL,
    jobTitle: "Software Developer",
    worksFor: {
      "@type": "Organization",
      name: currentExp.company,
    },
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    email: `mailto:${PROFILE.email}`,
  };

  return (
    <div className="space-y-24 md:space-y-32 py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* B. Hero Section */}
      <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-4 md:pt-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-primary/25 text-xs font-mono text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>Software Developer · Digitalization @ PPAP Automotive</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight leading-[1.06] text-foreground">
            Building Intelligent Software.{" "}
            <span className="text-gradient-sky">
              Connecting Technology With Reality.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {PROFILE.heroSubheadline}
          </p>

          <p className="text-sm sm:text-[15px] text-muted-foreground/90 max-w-2xl leading-relaxed">
            {PROFILE.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={PROFILE.resumeUrl}
              download="Priyanshu_Raj_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-border bg-surface hover:border-primary/40 text-foreground transition-colors"
            >
              <Download className="w-4 h-4" /> Download Resume
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="h-9 w-9 rounded-lg border border-border bg-surface flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="h-9 w-9 rounded-lg border border-border bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Priyanshu Raj"
              className="h-9 w-9 rounded-lg border border-border bg-surface flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <span className="text-xs font-mono text-muted-foreground ml-1">
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Authentic Profile Frame */}
        <div className="lg:col-span-4 flex justify-start lg:justify-end">
          <div className="w-full max-w-[320px] rounded-2xl border border-border bg-surface p-3 space-y-3">
            <div className="aspect-[4/4.2] rounded-xl overflow-hidden bg-secondary border border-border">
              <img
                src={PROFILE.photoUrl}
                alt="Priyanshu Raj"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="px-1.5 pb-1 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Full-Stack · IIoT · AI
                </p>
              </div>
              <Link
                href="/experience"
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-accent text-primary border border-primary/20 hover:opacity-85 transition-opacity shrink-0"
              >
                PPAP · 2026
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* C. About Me */}
      <FadeIn>
        <section id="about" className="scroll-mt-24">
          <SectionHeader
            eyebrow="About"
            title="Engineering systems that solve real problems"
            action={
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80"
              >
                More about me <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <div className="lg:col-span-5 rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
              <h3 className="text-sm font-mono uppercase tracking-wider text-primary">
                Core Engineering Interests
              </h3>
              <ul className="space-y-2.5">
                {PROFILE.interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* D. Experience Timeline */}
      <FadeIn>
        <section id="experience" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Experience"
            title="Professional Timeline"
            description="Clearly separated from personal and independent projects."
            action={
              <Link
                href="/experience"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80"
              >
                Full timeline <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="space-y-6 border-l border-border pl-5 sm:pl-7">
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={exp.id}
                className="relative rounded-2xl border border-border bg-surface p-6 sm:p-8"
              >
                <span
                  className={`absolute -left-[26px] sm:-left-[34px] top-8 h-3 w-3 rounded-full ring-4 ring-background ${
                    idx === 0 ? "bg-primary" : "bg-muted-foreground"
                  }`}
                />
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-border">
                  <div className="flex items-start gap-4">
                    <div className="h-11 w-11 rounded-xl bg-accent border border-primary/25 text-primary flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-medium text-primary">
                        {exp.role}
                        {exp.department ? ` · ${exp.department}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
                    <span className="px-2.5 py-1 rounded-md bg-secondary border border-border">
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-5 space-y-5">
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
                    {exp.summary}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {exp.focusAreas.map((area) => (
                      <div
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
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
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* E. Featured Projects */}
      <FadeIn>
        <section id="projects" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Professional digitalization work, web platforms, and experimental AI builds. Open any project for its architecture and case study."
            action={
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface hover:border-primary/40 text-foreground transition-colors"
              >
                All {PROJECTS.length} Projects <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      </FadeIn>

      {/* F. Technical Expertise */}
      <FadeIn>
        <section id="skills" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Technical Expertise"
            title="Tools & Technologies"
            description="Grouped by engineering domain — no arbitrary proficiency percentages."
            action={
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80"
              >
                View skills page <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />
          <SkillsSection groups={SKILL_GROUPS} />
        </section>
      </FadeIn>

      {/* G. Engineering Approach */}
      <FadeIn>
        <section id="approach" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Engineering Approach"
            title="How I build software"
            description="A structured workflow from requirement discovery to production monitoring."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ENGINEERING_APPROACH.map((item) => (
              <div
                key={item.step}
                className="surface-card p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-primary px-2 py-0.5 rounded bg-accent border border-primary/20 inline-block">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* H. GitHub Integration */}
      <FadeIn>
        <section id="github" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Open Source & Code"
            title="GitHub Activity"
            description="Public repositories fetched server-side from the GitHub API."
          />
          <GitHubSection
            profile={github.profile}
            repos={github.repos}
            topLanguages={github.topLanguages}
            error={github.error}
          />
        </section>
      </FadeIn>

      {/* I. Engineering Blog */}
      <FadeIn>
        <section id="blog" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Engineering Blog"
            title="Writing & Planned Topics"
            description="Published articles alongside upcoming technical posts — planned drafts are clearly marked until written."
            action={
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:opacity-80"
              >
                View all <ArrowUpRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid lg:grid-cols-12 gap-6">
            {/* Published */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                Published
              </p>
              {PUBLISHED_BLOGS.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blogs/${post.slug}`}
                  className="surface-card p-6 block space-y-3 group"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                    <span className="px-2 py-0.5 rounded bg-accent text-primary border border-primary/20">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>

            {/* Planned Topics */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Planned Topics (Not Yet Published)
              </p>
              <div className="rounded-2xl border border-border bg-surface divide-y divide-border">
                {PLANNED_ARTICLES.slice(0, 4).map((topic) => (
                  <div key={topic.title} className="p-4 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                        {topic.title}
                      </p>
                      <p className="text-xs text-muted-foreground">{topic.category}</p>
                    </div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-secondary border border-border text-muted-foreground shrink-0">
                      Planned
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* J. Currently Exploring */}
      <FadeIn>
        <section id="exploring" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Continuous Growth"
            title="Currently Exploring"
            description="Areas I am actively studying and sharpening to become a stronger software engineer."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CURRENTLY_EXPLORING.map((item) => (
              <div key={item.title} className="surface-card p-5 space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Compass className="w-4 h-4 shrink-0" />
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* K. Contact CTA */}
      <FadeIn>
        <section className="rounded-2xl border border-primary/25 bg-surface p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl opacity-70"
            style={{ background: "radial-gradient(circle, var(--hero-glow) 0%, transparent 70%)" }}
          />
          <div className="space-y-3 max-w-xl relative z-10">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
              Get in Touch
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Open to engineering roles, collaborations, and practical software builds.
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Reach out directly via email or send a message through the contact form.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 relative z-10 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Contact Form <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border border-border bg-secondary hover:border-primary/40 text-foreground transition-colors"
            >
              <Mail className="w-4 h-4" /> Email Me
            </a>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
