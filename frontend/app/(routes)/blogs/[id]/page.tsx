"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function BlogPostPage() {
    const { id } = useParams();
    const router = useRouter();
    const [blog, setBlog] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/data")
            .then(res => res.json())
            .then(data => {
                if (data && data.blogs) {
                    const found = data.blogs.find((b: any) => b.id === id);
                    if (found) setBlog(found);
                    else router.push("/blogs");
                }
                setLoading(false);
            })
            .catch(console.error);
    }, [id, router]);

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" /></div>;
    if (!blog) return null;

    return (
        <article className="max-w-3xl mx-auto py-12 px-4">
            <Link href="/blogs" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to all blogs
            </Link>

            <header className="mb-10 text-center">
                <div className="flex justify-center items-center gap-2 text-sm text-slate-500 mb-4">
                    <Calendar className="w-4 h-4" />
                    <time dateTime={blog.date}>{new Date(blog.date).toLocaleDateString("en-US", { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">{blog.title}</h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">{blog.excerpt}</p>
            </header>

            <div className="w-full aspect-video md:aspect-[2/1] rounded-2xl overflow-hidden mb-12 shadow-lg">
                <img src={blog.coverImage || "/blog-placeholder.jpg"} alt={blog.title} className="w-full h-full object-cover" />
            </div>

            <div className="prose prose-lg prose-slate max-w-none">
                <ReactMarkdown>{blog.content}</ReactMarkdown>
            </div>
        </article>
    );
}
