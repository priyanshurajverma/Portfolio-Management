import type { GitHubProfile, GitHubRepo } from "@/types/portfolio";

export const GITHUB_USERNAME = "priyanshurajverma";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "priyanshu-raj-portfolio",
};

export async function getGitHubData(): Promise<{
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  topLanguages: { name: string; count: number }[];
  error: boolean;
}> {
  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return { profile: null, repos: [], topLanguages: [], error: true };
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const allRepos = (await reposRes.json()) as GitHubRepo[];

    const ownRepos = allRepos.filter((r) => !r.fork);
    const featuredRepos = [...ownRepos]
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 6);

    const langCounts = new Map<string, number>();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }

    const topLanguages = Array.from(langCounts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return {
      profile,
      repos: featuredRepos,
      topLanguages,
      error: false,
    };
  } catch {
    return { profile: null, repos: [], topLanguages: [], error: true };
  }
}
