"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import portfolioData from "@/data/data.json";

interface Message {
  role: "user" | "model";
  content: string;
}

const QUICK_PROMPTS = [
  "What projects are live?",
  "Tell me about your skills",
  "What are you building now?",
  "How can I contact you?",
];

function generateLocalReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    const summary = portfolioData.skills
      .map((s) => `• ${s.category}: ${s.items.map((i) => i.name).join(", ")}`)
      .join("\n");
    return `Here is Priyanshu's core stack:\n${summary}`;
  }

  if (q.includes("live") || q.includes("project") || q.includes("work") || q.includes("built")) {
    const live = portfolioData.projects.filter(
      (p) => p.demoUrl && p.demoUrl !== "#" && p.demoUrl.startsWith("http")
    );
    const list = live.map((p) => `• ${p.title} — ${p.demoUrl}`).join("\n");
    return `Priyanshu has ${portfolioData.projects.length} showcased projects, including ${live.length} live web apps:\n${list}\n\nVisit /projects to filter and inspect highlights!`;
  }

  if (q.includes("wms") || q.includes("warehouse") || q.includes("current") || q.includes("building") || q.includes("now")) {
    return portfolioData.about.currentWorking;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return `You can reach Priyanshu directly at ${portfolioData.about.email}, connect on LinkedIn, or use the Contact page (/contact).`;
  }

  if (q.includes("resume") || q.includes("cv")) {
    return `You can preview and download Priyanshu's PDF resume directly from the Resume page (/resume).`;
  }

  if (q.includes("education") || q.includes("college") || q.includes("degree") || q.includes("study")) {
    return `Priyanshu is pursuing his B.Tech in Computer Science & Engineering at Maharshi Dayanand University, after completing his Diploma in CSE in 2025 with 8.9 CGPA.`;
  }

  return `I can tell you about Priyanshu's live projects, technical skills, current WMS build, education, resume, or contact details. Try asking "What projects are live?" or "Tell me about your skills"!`;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content:
        "Hi! I'm Priyanshu's portfolio assistant. Ask me about his live projects, tech stack, WMS build, or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = generateLocalReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", content: trimmed },
      { role: "model", content: reply },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[370px] h-[500px] bg-white rounded-3xl flex flex-col shadow-2xl shadow-slate-900/15 overflow-hidden border border-slate-200"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-slate-900 text-white flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-[#1a73e8] flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm leading-tight">
                    Portfolio Assistant
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Instant answers from real data
                  </p>
                </div>
              </div>
              <button
                className="h-8 w-8 rounded-full hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70"
              ref={scrollRef}
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line",
                    msg.role === "user"
                      ? "bg-[#1a73e8] text-white ml-auto rounded-br-sm"
                      : "bg-white text-slate-800 mr-auto rounded-bl-sm border border-slate-200/90 shadow-xs"
                  )}
                >
                  {msg.content}
                </div>
              ))}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendMessage(prompt)}
                      className="text-xs px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#1a73e8] hover:text-[#1a73e8] hover:bg-blue-50/50 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-slate-200 bg-white flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, WMS..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-[#1a73e8]/30 focus:border-[#1a73e8] outline-none placeholder:text-slate-400"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim()}
                className="rounded-full shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((v) => !v)}
        aria-label="Open portfolio assistant"
        className="h-13 w-13 rounded-full bg-slate-900 hover:bg-[#1a73e8] shadow-xl shadow-slate-900/20 flex items-center justify-center text-white transition-colors cursor-pointer ml-auto"
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
      </motion.button>
    </div>
  );
}
