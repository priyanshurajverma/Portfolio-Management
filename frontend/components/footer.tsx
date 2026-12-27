import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-10 mt-20 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-slate-900 text-white text-[10px] font-mono font-bold flex items-center justify-center">
              PR
            </span>
            <span className="font-semibold text-slate-900">Priyanshu Raj</span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <span className="text-slate-500">
            &copy; {new Date().getFullYear()} Built with Next.js, TypeScript &amp; Framer Motion
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm text-slate-600">
          <Link href="/projects" className="hover:text-slate-900 transition-colors">
            Projects
          </Link>
          <Link href="/skills" className="hover:text-slate-900 transition-colors">
            Skills
          </Link>
          <Link href="/resume" className="hover:text-slate-900 transition-colors">
            Resume
          </Link>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/priyanshurajverma?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshu-raj-ba9828291/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-[#1a73e8] hover:border-blue-200 hover:bg-blue-50 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:rajpriyanshu07sep@gmail.com"
              aria-label="Email"
              className="p-2 rounded-full border border-slate-200 text-slate-600 hover:text-[#1a73e8] hover:border-blue-200 hover:bg-blue-50 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
