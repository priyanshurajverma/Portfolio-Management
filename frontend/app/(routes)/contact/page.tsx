"use client";

import { useAnalytics } from "@/hooks/useAnalytics";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

const EMAIL = "rajpriyanshu07sep@gmail.com";

export default function ContactPage() {
  useAnalytics();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to send message");
      }

      setStatus("success");
      setFormData({ name: "", email: "", contactNumber: "", message: "" });
    } catch (error: any) {
      setErrorMsg(error?.message || "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 sm:py-12">
      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Left Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="md:col-span-5 space-y-6"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f0fe] text-[#174ea6] border border-blue-200/80 text-xs font-mono font-medium">
              Contact
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Let&apos;s build together
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Open to software engineering internships, full-stack roles, and interesting product collaborations. Drop a note and I&apos;ll reply promptly.
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-xl bg-blue-50 text-[#1a73e8] border border-blue-100 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-sm font-medium text-slate-900 hover:text-[#1a73e8] truncate block"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[#0f9d58]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-50 text-[#0f9d58] border border-emerald-100 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-900">
                  Faridabad, Haryana, India (Remote OK)
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <a
              href="https://github.com/priyanshurajverma?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-sm font-medium text-slate-700 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/priyanshu-raj-ba9828291/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-sm font-medium text-slate-700 hover:text-[#1a73e8] hover:border-blue-200 transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45 }}
          className="md:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs"
        >
          {status === "success" ? (
            <div className="text-center py-12 px-4 bg-emerald-50 rounded-2xl border border-emerald-200/80 space-y-3">
              <div className="h-12 w-12 rounded-full bg-[#0f9d58] text-white flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="text-emerald-900 font-bold text-xl">
                Message Sent!
              </h3>
              <p className="text-emerald-800/80 text-sm max-w-sm mx-auto">
                Thanks for reaching out. I&apos;ll get back to you as soon as possible.
              </p>
              <Button
                variant="outline"
                className="mt-2 rounded-full bg-white"
                onClick={() => setStatus("idle")}
              >
                Send another message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] transition-all placeholder:text-slate-400"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] transition-all placeholder:text-slate-400"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contactNumber"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Phone / Contact Number
                </label>
                <input
                  type="tel"
                  id="contactNumber"
                  required
                  value={formData.contactNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, contactNumber: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] transition-all placeholder:text-slate-400"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] transition-all placeholder:text-slate-400 resize-none"
                  placeholder="Tell me about the role, project, or timeline..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full mt-2"
                disabled={status === "loading"}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </>
                )}
              </Button>

              {status === "error" && (
                <p className="text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 text-xs text-center mt-2">
                  {errorMsg}
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
