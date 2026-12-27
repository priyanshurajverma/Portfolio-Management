"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Menu, X, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-4 pt-3 sm:pt-4">
      <div
        className={cn(
          "max-w-6xl mx-auto rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between transition-all duration-300 border",
          scrolled
            ? "bg-white/92 backdrop-blur-xl border-slate-200 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.14)]"
            : "bg-white/75 backdrop-blur-md border-slate-200/80 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]"
        )}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setIsOpen(false)}
        >
          <span className="h-8 w-8 rounded-full bg-slate-900 text-white text-xs font-mono font-bold flex items-center justify-center group-hover:bg-[#1a73e8] transition-colors">
            PR
          </span>
          <span className="font-semibold text-sm sm:text-[15px] tracking-tight text-slate-900">
            Priyanshu Raj
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {routes.map((route) => {
            const active =
              route.href === "/"
                ? pathname === "/"
                : pathname.startsWith(route.href);
            return (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors",
                  active
                    ? "text-[#174ea6]"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#e8f0fe] -z-10"
                  />
                )}
                {route.label}
              </Link>
            );
          })}
        </div>

        {/* Right Action */}
        <div className="hidden md:flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            className="rounded-full px-4 shadow-xs"
            asChild
          >
            <Link href="/resume">
              <FileText className="w-3.5 h-3.5 mr-1.5" />
              Resume
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 max-w-6xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl p-3 border border-slate-200 shadow-xl md:hidden flex flex-col gap-1"
          >
            {routes.map((route) => {
              const active =
                route.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(route.href);
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-sm font-medium py-2.5 px-4 rounded-xl transition-colors",
                    active
                      ? "bg-[#e8f0fe] text-[#174ea6]"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {route.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-1 border-t border-slate-100">
              <Button className="w-full rounded-xl" asChild>
                <Link href="/resume" onClick={() => setIsOpen(false)}>
                  <FileText className="w-4 h-4 mr-2" />
                  View Resume
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
