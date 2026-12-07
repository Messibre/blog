"use client";

import { Search, Sun, Moon, PenLine } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export function BlogHeader() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [logoFailed, setLogoFailed] = useState(false);
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const submitSearch = () => {
    const trimmed = query.trim();
    router.push(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/");
    setSearchOpen(false);
  };

  return (
    <header className="w-full py-8 px-6 md:px-8">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-[family-name:var(--font-playfair)] text-xl md:text-2xl text-foreground tracking-tight hover:text-accent transition-colors"
        >
          {logoFailed ? (
            <PenLine className="w-5 h-5 text-accent" aria-hidden="true" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/logo.png"
              alt="MessiBre logo"
              width={32}
              height={32}
              className="w-8 h-8 rounded-full object-cover ring-1 ring-accent/30"
              onError={() => setLogoFailed(true)}
            />
          )}
          Meseret Birhanu
        </Link>

        <div className="flex items-center gap-2">
          {searchOpen ? (
            <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-2 duration-200">
              <input
                type="text"
                placeholder="Search posts..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-b border-muted-foreground/30 px-2 py-1 text-sm focus:outline-none focus:border-accent w-32 md:w-48"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setSearchOpen(false);
                    return;
                  }
                  if (e.key !== "Enter") return;
                  // don't submit while an IME is composing (CJK input)
                  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                  e.preventDefault();
                  submitSearch();
                }}
                onBlur={() => {
                  if (!query.trim()) setSearchOpen(false);
                }}
              />
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            <Sun className="w-5 h-5 hidden dark:block" />
            <Moon className="w-5 h-5 block dark:hidden" />
          </button>
        </div>
      </div>
    </header>
  );
}
