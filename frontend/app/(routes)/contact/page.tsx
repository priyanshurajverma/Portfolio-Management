import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ContactForm } from "@/components/contact-form";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Priyanshu Raj for software engineering roles, full-stack projects, or industrial digitalization collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 space-y-6">
          <header className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
              Contact
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Let&apos;s connect
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Whether you&apos;re hiring for a software engineering role, exploring a web or automation build, or just want to connect — feel free to reach out.
            </p>
          </header>

          <div className="space-y-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="surface-card p-4 flex items-center gap-3.5"
            >
              <div className="h-10 w-10 rounded-lg bg-accent border border-primary/20 text-primary flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="text-sm font-medium text-foreground truncate">
                  {PROFILE.email}
                </p>
              </div>
            </a>

            <div className="surface-card p-4 flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-lg bg-accent border border-primary/20 text-primary flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Location
                </p>
                <p className="text-sm font-medium text-foreground">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface hover:border-primary/40 text-foreground transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-surface hover:border-primary/40 text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="md:col-span-7 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
