import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { PLANNED_ARTICLES, PUBLISHED_BLOGS } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Engineering Blog",
  description:
    "Technical articles and planned engineering notes by Priyanshu Raj on FastAPI, PostgreSQL, Industrial IoT, Ubuntu deployment, and AI automation.",
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <div className="py-12 md:py-16 max-w-5xl mx-auto space-y-14">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
          Engineering Blog
        </p>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          Articles &amp; Notes
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Practical writing across full-stack engineering, industrial digitalization, databases, and automation. Planned topics are clearly marked and will be published once drafted.
        </p>
      </header>

      {/* Published Articles */}
      <section className="space-y-6">
        <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-400">
          Published ({PUBLISHED_BLOGS.length})
        </h2>
        <div className="grid gap-6">
          {PUBLISHED_BLOGS.map((post) => (
            <article
              key={post.slug}
              className="surface-card overflow-hidden grid md:grid-cols-12 group"
            >
              {post.coverImage && (
                <Link
                  href={`/blogs/${post.slug}`}
                  className="md:col-span-5 aspect-[16/10] md:aspect-auto bg-secondary overflow-hidden block"
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
              )}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-accent text-primary border border-primary/20">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <Link href={`/blogs/${post.slug}`}>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-secondary border border-border text-secondary-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary pt-1"
                >
                  Read Article <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Planned Topics */}
      <section className="space-y-6 pt-4 border-t border-border">
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Planned Topics — Not Yet Published ({PLANNED_ARTICLES.length})
          </h2>
          <p className="text-sm text-muted-foreground">
            Upcoming engineering articles planned around real-world systems and workflows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {PLANNED_ARTICLES.map((topic) => (
            <div
              key={topic.title}
              className="rounded-2xl border border-dashed border-border bg-surface/70 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-mono text-primary">
                  {topic.category}
                </span>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-secondary border border-border text-muted-foreground">
                  Planned
                </span>
              </div>
              <h3 className="font-semibold text-foreground flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                {topic.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {topic.summary}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {topic.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-secondary/70 border border-border text-muted-foreground"
                  >
                    {t}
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
