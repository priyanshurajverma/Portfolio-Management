import Link from "next/link";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "About Priyanshu Raj — Software Developer in Digitalization at PPAP Automotive and Computer Science Engineering student.",
  path: "/about",
});

export default function AboutPage() {
  const currentRole = EXPERIENCE[0];

  return (
    <div className="py-12 md:py-16 space-y-14 max-w-5xl mx-auto">
      <header className="space-y-3">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
          About Me
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          {PROFILE.name}
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
          {PROFILE.tagline}
        </p>
      </header>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-2.5">
            <div className="aspect-square rounded-xl overflow-hidden bg-secondary">
              <img
                src={PROFILE.photoUrl}
                alt="Priyanshu Raj"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 space-y-3 text-sm">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Current Role
              </p>
              <p className="font-semibold text-foreground mt-0.5">
                {currentRole.role}
              </p>
              <p className="text-xs text-primary">
                {currentRole.company} · {currentRole.department}
              </p>
            </div>
            <div className="pt-3 border-t border-border">
              <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Location
              </p>
              <p className="font-medium text-foreground mt-0.5 inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" /> {PROFILE.location}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-8">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base">
            {PROFILE.aboutParagraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-bold text-foreground">
              Engineering Interests
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {PROFILE.interests.map((interest) => (
                <div
                  key={interest}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-primary" /> Education
            </h2>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="rounded-2xl border border-border bg-surface p-6 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-foreground">{edu.role}</h3>
                    <span className="text-xs font-mono text-muted-foreground bg-secondary border border-border px-2.5 py-0.5 rounded">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-primary font-medium">{edu.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {edu.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90"
            >
              View Experience <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-border bg-surface hover:border-primary/40 text-foreground"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
