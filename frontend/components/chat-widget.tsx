"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE, PROFILE, PROJECTS, SKILL_GROUPS } from "@/data/portfolio";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "What is your current role?",
  "Key projects",
  "Technical skills",
  "How to contact",
];

function buildReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("role") || q.includes("work") || q.includes("ppap") || q.includes("experience")) {
    const exp = EXPERIENCE[0];
    return `${PROFILE.name} works as a ${exp.role} in the ${exp.department} at ${exp.company} (Joining: ${exp.period}). Focus areas include internal software development, industrial workflow digitization, backend APIs, and database integration.`;
  }
  if (q.includes("project") || q.includes("ehs") || q.includes("iiot") || q.includes("built")) {
    const flagship = PROJECTS.filter((p) => p.featured)
      .map((p) => `• ${p.title} (${p.status})`)
      .join("\n");
    return `Featured projects:\n${flagship}\n\nVisit /projects to filter and open detailed case studies.`;
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return SKILL_GROUPS.map((g) => `• ${g.title}: ${g.skills.slice(0, 5).join(", ")}`).join("\n");
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire")) {
    return `Email: ${PROFILE.email}\nLinkedIn: ${PROFILE.linkedinUrl}\nOr use the Contact form at /contact.`;
  }
  if (q.includes("resume") || q.includes("cv")) {
    return `Preview or download the PDF resume at /resume.`;
  }
  return `I can share verified details about ${PROFILE.name}'s role at PPAP Automotive, featured projects, technical stack, resume, or contact info.`;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Hi! Ask me about Priyanshu's role, projects, technical skills, or contact details.`,
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "assistant", content: buildReply(trimmed) },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[360px] h-[460px] rounded-2xl border border-border bg-surface shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-border flex items-center justify-between bg-secondary/60">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground leading-none">
                    Portfolio Guide
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Answers from verified portfolio data
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="h-8 w-8 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "ml-auto bg-primary text-primary-foreground"
                      : "mr-auto bg-secondary text-foreground border border-border"
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => send(prompt)}
                      className="text-xs px-2.5 py-1 rounded-md border border-border bg-secondary/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-border flex gap-2 bg-surface"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 px-3 py-2 rounded-lg text-sm bg-secondary/70 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send message"
                className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center disabled:opacity-40 cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Toggle portfolio guide"
        className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:opacity-90 flex items-center justify-center transition-opacity cursor-pointer ml-auto"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
