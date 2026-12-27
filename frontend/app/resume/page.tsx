"use client";

import { Button } from "@/components/ui/button";
import { Download, ExternalLink, FileText, Printer } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumePage() {
  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs"
      >
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 rounded-2xl bg-[#e8f0fe] text-[#1a73e8] border border-blue-200/80 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Curriculum Vitae / Resume
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Preview below, download the PDF copy, or open the print-friendly web version.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <Button className="rounded-full" asChild>
            <a href="/resume.pdf" download="Priyanshu_Raj_Resume.pdf">
              <Download className="mr-2 h-4 w-4" /> Download PDF
            </a>
          </Button>
          <Button variant="outline" className="rounded-full" asChild>
            <a href="/resume.html" target="_blank" rel="noopener noreferrer">
              <Printer className="mr-2 h-4 w-4" /> Web View
            </a>
          </Button>
          <Button variant="ghost" className="rounded-full" asChild>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> Open
            </a>
          </Button>
        </div>
      </motion.div>

      {/* Embedded PDF Preview */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.45 }}
        className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm"
      >
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between text-xs font-mono text-slate-500">
          <span>Priyanshu_Raj_Resume.pdf</span>
          <span>A4 • PDF Document</span>
        </div>
        <iframe
          src="/resume.pdf#view=FitH"
          title="Priyanshu Raj Resume PDF"
          className="w-full h-[75vh] min-h-[600px] bg-slate-100"
        />
      </motion.div>
    </div>
  );
}
