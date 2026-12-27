"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ExternalLink } from "lucide-react";
import ReactMarkdown from "react-markdown";
import portfolioData from "@/data/data.json";
import { Button } from "@/components/ui/button";

export default function BlogPostPage() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<any>(
    () => portfolioData.blogs.find((b: any) => b.id === id) || null
  );
  const [checked, setChecked] = useState(Boolean(blog));

  useEffect(() => {
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.blogs) {
          const found = data.blogs.find((b: any) => b.id === id);
          if (found) setBlog(found);
          else router.push("/blogs");
        }
        setChecked(true);
      })
      .catch(() => setChecked(true));
  }, [id, router]);

  if (!checked && !blog) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-8 h-8 rounded-full border-4 border-[#1a73e8] border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!blog) return null;

  const coverSrc =
    blog.coverImage && !blog.coverImage.includes("medium.com/@")
      ? blog.coverImage
      : "/projects/ai.png";

  return (
    <article className="max-w-3xl mx-auto py-8 sm:py-12">
      <Link
        href="/blogs"
        className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to all articles
      </Link>

      <header className="mb-10 text-center space-y-4">
        <div className="flex justify-center flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <time dateTime={blog.date}>
              {new Date(blog.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {blog.readTime || "4 min read"}
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
          {blog.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          {blog.excerpt}
        </p>
        {blog.externalUrl && (
          <div className="pt-2">
            <Button variant="outline" size="sm" className="rounded-full" asChild>
              <a
                href={blog.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Also on Medium <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </Button>
          </div>
        )}
      </header>

      <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden mb-10 border border-slate-200 shadow-sm bg-slate-100">
        <img
          src={coverSrc}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 prose prose-lg prose-slate max-w-none">
        <ReactMarkdown>{blog.content}</ReactMarkdown>
      </div>
    </article>
  );
}
