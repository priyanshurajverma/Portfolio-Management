"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [authError, setAuthError] = useState("");
    const [authLoading, setAuthLoading] = useState(false);

    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Blog form state
    const [newBlog, setNewBlog] = useState({ title: "", content: "", excerpt: "", coverImage: "" });

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthLoading(true);
        setAuthError("");
        try {
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ password })
            });
            if (res.ok) {
                setIsAuthenticated(true);
            } else {
                const body = await res.json().catch(() => ({}));
                setAuthError(body.error || "Incorrect password");
            }
        } catch (error) {
            setAuthError("Authentication failed");
        }
        setAuthLoading(false);
    };

    useEffect(() => {
        if (!isAuthenticated) return;
        
        fetch("/api/data")
            .then(res => res.json())
            .then(d => {
                setData(d);
                setLoading(false);
            })
            .catch(console.error);
    }, [isAuthenticated]);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/data", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            if (!res.ok) {
                const body = await res.json().catch(() => ({}));
                throw new Error(body.error || "Failed to save data");
            }
            alert("Data saved successfully!");
        } catch (e: any) {
            console.error(e);
            alert(e?.message || "Failed to save data");
        }
        setSaving(false);
    };

    const handleAddBlog = () => {
        if (!newBlog.title || !newBlog.content) return alert("Title and content required");
        const blogEntry = {
            id: Date.now().toString(),
            title: newBlog.title,
            excerpt: newBlog.excerpt,
            content: newBlog.content,
            coverImage: newBlog.coverImage || "/blog-placeholder.jpg",
            date: new Date().toISOString()
        };
        setData({
            ...data,
            blogs: [blogEntry, ...(data.blogs || [])]
        });
        setNewBlog({ title: "", content: "", excerpt: "", coverImage: "" });
    };

    const handleDeleteBlog = (id: string) => {
        setData({
            ...data,
            blogs: data.blogs.filter((b: any) => b.id !== id)
        });
    };

    if (!isAuthenticated) {
        return (
            <div className="max-w-md mx-auto py-32 px-4">
                <div className="glass p-8 rounded-2xl space-y-6">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold">Admin Login</h1>
                        <p className="text-muted-foreground text-sm mt-2">Please enter your password to continue</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter password"
                                required
                            />
                        </div>
                        {authError && <p className="text-red-500 text-sm">{authError}</p>}
                        <Button type="submit" className="w-full" disabled={authLoading}>
                            {authLoading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : null}
                            Login
                        </Button>
                    </form>
                </div>
            </div>
        );
    }

    if (loading) return <div className="p-12 text-center">Loading admin panel...</div>;

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 space-y-12">
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Admin Panel</h1>
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : null}
                        Save Changes
                    </Button>
                </div>
            </div>

            {/* About Section Edit */}
            <div className="glass p-6 rounded-2xl space-y-6">
                <h2 className="text-2xl font-bold">Edit About Page</h2>
                
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Profile Photo URL</label>
                        <input
                            type="text"
                            value={data?.about?.photoUrl || ""}
                            onChange={e => setData({...data, about: {...data.about, photoUrl: e.target.value}})}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Resume File Path / URL</label>
                        <input
                            type="text"
                            value={data?.about?.resumeUrl || ""}
                            onChange={e => setData({...data, about: {...data.about, resumeUrl: e.target.value}})}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-1">Current Working / Focus</label>
                    <textarea
                        value={data?.about?.currentWorking || ""}
                        onChange={e => setData({...data, about: {...data.about, currentWorking: e.target.value}})}
                        className="w-full p-2 border rounded h-24"
                    />
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Experience</h3>
                    {data?.about?.experience?.map((exp: any, i: number) => (
                        <div key={i} className="border p-4 rounded mb-4 space-y-2">
                            <input 
                                type="text" 
                                value={exp.title} 
                                onChange={e => {
                                    const newExp = [...data.about.experience];
                                    newExp[i].title = e.target.value;
                                    setData({...data, about: {...data.about, experience: newExp}});
                                }}
                                className="w-full p-2 border rounded" 
                                placeholder="Job Title"
                            />
                            <input 
                                type="text" 
                                value={exp.company} 
                                onChange={e => {
                                    const newExp = [...data.about.experience];
                                    newExp[i].company = e.target.value;
                                    setData({...data, about: {...data.about, experience: newExp}});
                                }}
                                className="w-full p-2 border rounded" 
                                placeholder="Company"
                            />
                            <textarea 
                                value={exp.description} 
                                onChange={e => {
                                    const newExp = [...data.about.experience];
                                    newExp[i].description = e.target.value;
                                    setData({...data, about: {...data.about, experience: newExp}});
                                }}
                                className="w-full p-2 border rounded h-20" 
                                placeholder="Description"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Blogs Section Edit */}
            <div className="glass p-6 rounded-2xl space-y-6">
                <h2 className="text-2xl font-bold">Manage Blogs</h2>
                
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
                    <h3 className="font-semibold text-lg">Add New Blog</h3>
                    <input
                        type="text"
                        placeholder="Blog Title"
                        value={newBlog.title}
                        onChange={e => setNewBlog({...newBlog, title: e.target.value})}
                        className="w-full p-2 border rounded"
                    />
                    <input
                        type="text"
                        placeholder="Excerpt (short description)"
                        value={newBlog.excerpt}
                        onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})}
                        className="w-full p-2 border rounded"
                    />
                    <input
                        type="text"
                        placeholder="Cover Image URL"
                        value={newBlog.coverImage}
                        onChange={e => setNewBlog({...newBlog, coverImage: e.target.value})}
                        className="w-full p-2 border rounded"
                    />
                    <textarea
                        placeholder="Markdown Content"
                        value={newBlog.content}
                        onChange={e => setNewBlog({...newBlog, content: e.target.value})}
                        className="w-full p-2 border rounded h-40 font-mono text-sm"
                    />
                    <Button onClick={handleAddBlog} variant="default">Add Blog Post</Button>
                </div>

                <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Existing Blogs</h3>
                    {data?.blogs?.map((blog: any) => (
                        <div key={blog.id} className="flex justify-between items-center border p-4 rounded bg-white">
                            <div>
                                <h4 className="font-bold">{blog.title}</h4>
                                <p className="text-sm text-slate-500">{new Date(blog.date).toLocaleDateString()}</p>
                            </div>
                            <Button variant="destructive" size="sm" onClick={() => handleDeleteBlog(blog.id)}>
                                Delete
                            </Button>
                        </div>
                    ))}
                    {(!data?.blogs || data.blogs.length === 0) && (
                        <p className="text-slate-500">No blogs published yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
