"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogCardProps {
  id: string;
  title: string;
  description: string;
  date: string;
  readTime?: string;
  index: number;
}

export function BlogCard({
  id,
  title,
  description,
  date,
  readTime = "4 min read",
  index,
}: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.08 }}
      className="group"
    >
      <Link href={`/blogs/${id}`}>
        <article className="bg-white rounded-2xl p-6 h-full border border-slate-200/90 hover:border-blue-200 hover:shadow-[0_16px_36px_-20px_rgba(26,115,232,0.18)] transition-all duration-300 flex flex-col">
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {readTime}
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2.5 text-slate-900 group-hover:text-[#1a73e8] transition-colors">
            {title}
          </h3>
          <p className="text-slate-600 text-sm line-clamp-3 mb-5 flex-1">
            {description}
          </p>
          <span className="inline-flex items-center text-sm font-medium text-[#1a73e8] group-hover:gap-2 transition-all">
            Read article <ArrowRight className="w-4 h-4 ml-1" />
          </span>
        </article>
      </Link>
    </motion.div>
  );
}
