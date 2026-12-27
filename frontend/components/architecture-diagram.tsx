import { ArrowDown, ArrowRight } from "lucide-react";
import type { ArchitectureStep } from "@/types/portfolio";

export function ArchitectureDiagram({
  summary,
  flow,
}: {
  summary: string;
  flow: ArchitectureStep[];
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
      <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>

      {/* Desktop horizontal wrap / Mobile vertical pipeline */}
      <div className="flex flex-col lg:flex-row lg:flex-wrap items-stretch lg:items-center gap-3">
        {flow.map((node, index) => (
          <div key={node.label} className="flex flex-col lg:flex-row items-center gap-3">
            <div className="w-full lg:w-auto lg:min-w-[148px] rounded-xl border border-primary/25 bg-accent/60 px-4 py-3 text-left lg:text-center">
              <div className="flex items-center justify-between lg:justify-center gap-2">
                <span className="text-[10px] font-mono text-primary/90">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-foreground">
                  {node.label}
                </p>
              </div>
              {node.detail && (
                <p className="text-[11px] text-muted-foreground mt-1 leading-snug">
                  {node.detail}
                </p>
              )}
            </div>

            {index < flow.length - 1 && (
              <div className="text-primary/70 shrink-0" aria-hidden="true">
                <ArrowDown className="w-4 h-4 lg:hidden" />
                <ArrowRight className="w-4 h-4 hidden lg:block" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
