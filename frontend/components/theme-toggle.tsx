"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className="h-9 w-9 rounded-lg border border-border bg-secondary/70 hover:bg-secondary text-muted-foreground hover:text-foreground inline-flex items-center justify-center transition-colors cursor-pointer"
    >
      {theme === "dark" ? (
        <Sun className="h-4 w-4 text-sky-400" />
      ) : (
        <Moon className="h-4 w-4 text-sky-600" />
      )}
    </button>
  );
}
