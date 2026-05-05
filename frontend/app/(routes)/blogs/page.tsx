"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";

export default function BlogsPage() {
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/data")
            .then(res => res.json())
            .then(data => {
                if (data && data.blogs) setBlogs(data.blogs);
                setLoading(false);
            })
            .catch(console.error);
    }, []);

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" /></div>;

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">Insights & Thoughts</h1>
                <p className="text-xl text-muted-foreground">My latest writings on software engineering, web development, and tech.</p>
            </div>

            {blogs.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-muted-foreground">No blogs published yet. Check back soon!</p>
                </div>
            ) : (
                <div className="grid gap-8">
                    {blogs.map((blog, idx) => (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            key={blog.id} 
                            className="glass flex flex-col md:flex-row gap-6 p-6 rounded-2xl group hover:border-primary/30 transition-all cursor-pointer"
                        >
                            <div className="w-full md:w-1/3 aspect-video md:aspect-square overflow-hidden rounded-xl">
                                <img src={blog.coverImage || "/blog-placeholder.jpg"} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="w-full md:w-2/3 flex flex-col justify-center">
                                <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                                    <Calendar className="w-4 h-4" />
                                    <span>{new Date(blog.date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{blog.title}</h2>
                                <p className="text-slate-600 mb-4 line-clamp-2">{blog.excerpt}</p>
                                <Link href={`/blogs/${blog.id}`} className="inline-flex items-center font-medium text-primary hover:text-primary/80">
                                    Read Article <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
