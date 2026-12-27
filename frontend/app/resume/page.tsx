import { Download, ExternalLink, FileText, Printer } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Resume",
  description: "Preview and download Priyanshu Raj's Software Developer resume PDF.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="py-12 md:py-16 max-w-5xl mx-auto space-y-8">
      <header className="rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-xl bg-accent border border-primary/20 text-primary flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Resume / CV
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Preview below, download the PDF copy, or open the print-friendly web version.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            download="Priyanshu_Raj_Resume.pdf"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90"
          >
            <Download className="h-4 w-4" /> Download PDF
          </a>
          <a
            href={PROFILE.resumeWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-border bg-secondary hover:border-primary/40 text-foreground"
          >
            <Printer className="h-4 w-4" /> Web View
          </a>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" /> Open
          </a>
        </div>
      </header>

      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="px-5 py-3 border-b border-border flex items-center justify-between text-xs font-mono text-muted-foreground bg-secondary/40">
          <span>Priyanshu_Raj_Resume.pdf</span>
          <span>PDF Document</span>
        </div>
        <iframe
          src={`${PROFILE.resumeUrl}#view=FitH`}
          title="Priyanshu Raj Resume PDF"
          className="w-full h-[75vh] min-h-[600px] bg-secondary"
        />
      </div>
    </div>
  );
}
