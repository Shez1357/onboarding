"use client";

import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

interface TopBarProps {
  right?: React.ReactNode;
  showSignIn?: boolean;
}

export function TopBar({ right, showSignIn = true }: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-lumi-bg/80 backdrop-blur-xl border-b border-lumi-border/60">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between gap-3 min-w-0">
        <Logo />
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {right}
          {showSignIn && (
            <a
              href="#"
              className="hidden xs:inline text-xs sm:text-sm font-medium text-lumi-muted hover:text-lumi-fg transition-colors mr-1 sm:mr-2"
            >
              Sign in
            </a>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}