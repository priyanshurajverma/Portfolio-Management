"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, BookOpen, Clock } from "lucide-react";
import portfolioData from "@/data/data.json";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<any[]>(portfolioData.blogs);

  useEffect(() => {
    fetch("/api/data")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.blogs) setBlogs(data.blogs);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 space-y-10">
      <motion.header
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto space-y-3"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f0fe] text-[#174ea6] border border-blue-200/80 text-xs font-mono font-medium">
          <BookOpen className="w-3.5 h-3.5" /> Engineering Notes
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Insights &amp; <span className="google-gradient-text">Articles</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg">
          Thoughts on software architecture, full-stack engineering, and practical AI.
        </p>
      </motion.header>

      {blogs.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/90">
          <p className="text-slate-500">No articles published yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {blogs.map((blog, idx) => (
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              key={blog.id}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden flex flex-col md:flex-row group hover:border-blue-200 hover:shadow-[0_20px_44px_-22px_rgba(26,115,232,0.18)] transition-all duration-300"
            >
              <Link
                href={`/blogs/${blog.id}`}
                className="w-full md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden bg-slate-100 shrink-0"
              >
                <img
                  src={
                    blog.coverImage && !blog.coverImage.includes("medium.com/@")
                      ? blog.coverImage
                      : "/projects/ai.png"
                  }
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-6 sm:p-8 flex flex-col justify-center flex-1 space-y-3">
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(blog.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {blog.readTime || "4 min read"}
                  </span>
                </div>
                <Link href={`/blogs/${blog.id}`}>
                  <h2 className="text-2xl font-bold text-slate-900 group-hover:text-[#1a73e8] transition-colors">
                    {blog.title}
                  </h2>
                </Link>
                <p className="text-slate-600 text-sm sm:text-base line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/blogs/${blog.id}`}
                    className="inline-flex items-center text-sm font-semibold text-[#1a73e8] hover:text-[#174ea6] group-hover:gap-1.5 transition-all"
                  >
                    Read Article <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
