"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Sparkles, Menu } from "lucide-react";
import { LogoIcon } from "@/components/ui/Logo";
import { Button } from "@/components/ui/button";
import { categories } from "@/config/categories";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      setMounted(true);
    });

    // Global Cmd+K shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        // If we are not on the home page, we shouldn't necessarily prevent default unless we navigate,
        // but let's navigate to home page if they press Cmd+K
        if (window.location.pathname !== "/") {
          e.preventDefault();
          router.push("/");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(handle);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <LogoIcon size={20} />
            </span>
            <span className="bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
              Jumpytools
            </span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              All Tools
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 transition-colors hover:text-foreground focus:outline-none">
                Categories
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                {categories.map((category) => (
                  <DropdownMenuItem key={category.id} className="p-0">
                    <Link
                      href={`/category/${category.id}`}
                      className="flex items-center gap-2 w-full px-1.5 py-1"
                    >
                      <span>{category.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link href="/guides" className="transition-colors hover:text-foreground">
              Guides
            </Link>
          </nav>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            title="Toggle Theme"
            className="rounded-lg"
            disabled={!mounted}
          >
            {!mounted ? (
              <div className="h-5 w-5 animate-pulse rounded-full bg-muted-foreground/20" />
            ) : theme === "dark" ? (
              <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
              <Moon className="h-5 w-5 text-indigo-500" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Navigation - Mobile (the desktop links are hidden below md) */}
          <DropdownMenu>
            <DropdownMenuTrigger
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem className="p-0">
                <Link href="/" className="flex items-center gap-2 w-full px-1.5 py-1 font-medium">
                  All Tools
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="p-0">
                <Link href="/guides" className="flex items-center gap-2 w-full px-1.5 py-1 font-medium">
                  Guides &amp; Tutorials
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {categories.map((category) => (
                <DropdownMenuItem key={category.id} className="p-0">
                  <Link
                    href={`/category/${category.id}`}
                    className="flex items-center gap-2 w-full px-1.5 py-1"
                  >
                    <span>{category.name}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Sparkles / Featured badge */}
          <div className="hidden sm:flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3 w-3" />
            <span>Free &amp; Private Tools</span>
          </div>
        </div>
      </div>
    </header>
  );
}
