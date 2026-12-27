export type ProjectCategory =
  | "Industrial & IIoT"
  | "Enterprise Software"
  | "AI & Automation"
  | "Web Platform"
  | "Developer Tools";

export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Experimental"
  | "Internal";

export interface ArchitectureStep {
  label: string;
  detail?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  kind: "Professional" | "Personal" | "Client / Collaboration";
  featured: boolean;
  technologies: string[];
  image?: string;
  imageNote?: string;
  liveUrl?: string;
  githubUrl?: string;
  overview: string;
  problemStatement: string;
  solution: string;
  architecture?: {
    summary: string;
    flow: ArchitectureStep[];
  };
  keyFeatures: string[];
  myContribution: string[];
  challenges: string[];
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  futureImprovements: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: "frontend" | "backend" | "database" | "ai" | "industrial" | "devops";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  department?: string;
  role: string;
  period: string;
  type: "Professional" | "Education";
  location?: string;
  summary: string;
  focusAreas: string[];
  technologies: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  coverImage?: string;
  externalUrl?: string;
}

export interface PlannedArticle {
  title: string;
  category: string;
  summary: string;
  tags: string[];
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  updated_at: string;
  fork: boolean;
}
