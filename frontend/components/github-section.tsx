import {
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import type { GitHubProfile, GitHubRepo } from "@/types/portfolio";
import { GITHUB_USERNAME } from "@/lib/github";

export function GitHubSection({
  profile,
  repos,
  topLanguages,
  error,
}: {
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  topLanguages: { name: string; count: number }[];
  error: boolean;
}) {
  if (error || !profile) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            <Github className="h-5 w-5 text-primary" />
            <span>@{GITHUB_USERNAME}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Explore public repositories, experiments, and source code directly on GitHub. Live API data is temporarily unavailable or rate-limited.
          </p>
        </div>
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity shrink-0"
        >
          Visit GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Strip */}
      <div className="rounded-2xl border border-border bg-surface p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatar_url}
            alt={profile.login}
            className="h-14 w-14 rounded-full border border-border object-cover shrink-0"
          />
          <div>
            <h3 className="font-bold text-foreground flex items-center gap-2">
              {profile.name || profile.login}
              <span className="text-xs font-mono font-normal text-muted-foreground">
                @{profile.login}
              </span>
            </h3>
            {profile.bio && (
              <p className="text-sm text-muted-foreground mt-0.5">{profile.bio}</p>
            )}
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-mono text-muted-foreground">
              <span>{profile.public_repos} public repos</span>
              <span>{profile.followers} followers</span>
            </div>
          </div>
        </div>

        <a
          href={profile.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-border bg-secondary hover:border-primary/40 hover:text-primary text-foreground transition-colors shrink-0 self-start md:self-auto"
        >
          <Github className="h-4 w-4" />
          View Profile
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Top Languages */}
      {topLanguages.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground mr-1">
            Languages in public repos:
          </span>
          {topLanguages.map((lang) => (
            <span
              key={lang.name}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-accent text-primary border border-primary/20"
            >
              {lang.name} · {lang.count}
            </span>
          ))}
        </div>
      )}

      {/* Repository Grid */}
      {repos.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card p-5 flex flex-col gap-3 h-full group"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-foreground group-hover:text-primary transition-colors break-all">
                  <BookMarked className="w-4 h-4 text-primary shrink-0" />
                  {repo.name}
                </span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">
                {repo.description || "Public repository on GitHub."}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-border text-[11px] font-mono text-muted-foreground">
                <span>{repo.language || "Code"}</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3" /> {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" /> {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
