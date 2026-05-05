"use client";

import { useAnalytics } from "@/hooks/useAnalytics";
import { ProjectCard } from "@/components/project-card";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

export default function ProjectsPage() {
    useAnalytics();

    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/data")
            .then(res => res.json())
            .then(data => {
                if (data && data.projects) {
                    setProjects(data.projects);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch projects", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="max-w-6xl mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold mb-2 text-center bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">Featured Projects</h1>
            <p className="text-center text-muted-foreground mb-12">A collection of my work and experiments.</p>

            {loading ? (
                <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                </div>
            ) : projects.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                    No projects found.
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id || project.title}
                            {...project}
                            index={index}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
