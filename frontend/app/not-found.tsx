import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center py-20 space-y-5">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
        Page not found
      </h1>
      <p className="text-sm sm:text-base text-muted-foreground max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90"
        >
          <ArrowLeft className="w-4 h-4" /> Back Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border border-border bg-surface hover:border-primary/40 text-foreground"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
