import type { Metadata } from "next";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://portfolio-management-chi.vercel.app";

export const SITE_NAME = "Priyanshu Raj";
export const SITE_TITLE = "Priyanshu Raj — Software Engineer & Full-Stack Developer";
export const SITE_DESCRIPTION =
  "Portfolio of Priyanshu Raj — Software Developer in Digitalization building full-stack web applications, Industrial IoT solutions, backend APIs, and AI-powered automation.";

export const DEFAULT_KEYWORDS = [
  "Priyanshu Raj",
  "Priyanshu Raj Software Developer",
  "Full Stack Developer",
  "Python Developer",
  "Next.js Developer",
  "Industrial IoT Developer",
  "Software Engineer Portfolio",
  "FastAPI Developer",
  "Digitalization Engineer",
];

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = DEFAULT_KEYWORDS,
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
