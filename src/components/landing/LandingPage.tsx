"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { TopBar } from "@/components/layout/TopBar";
import { MONTHLY_PRICE } from "@/types";

const features = [
  "Answers every call, 24/7",
  "Books meetings automatically",
  "Routes calls intelligently",
  "Sends instant summaries",
];

export function LandingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-lumi-bg">
      <TopBar />

      <main className="flex-1 flex flex-col">
        <section className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="w-full max-w-2xl mx-auto text-center min-w-0"
          >
            <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.2em] text-lumi-muted mb-6 sm:mb-8">
              AI Receptionist
            </p>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-lumi-fg leading-[1.08] mb-5 sm:mb-6">
              Never miss
              <br />
              another call.
            </h1>

            <p className="text-sm sm:text-lg md:text-xl text-lumi-muted leading-relaxed max-w-md mx-auto mb-10 sm:mb-14 px-2">
              Lumi answers, schedules, and delights your callers — so you can
              focus on what matters.
            </p>

            <ul className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 mb-12 sm:mb-16 text-sm text-lumi-muted">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-lumi-fg shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <div className="inline-flex flex-col items-center gap-4 sm:gap-5 w-full max-w-xs sm:max-w-none mx-auto">
              <div className="text-center">
                <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-lumi-fg tabular-nums">
                  £{MONTHLY_PRICE}
                  <span className="text-base sm:text-lg font-normal text-lumi-muted">
                    /month
                  </span>
                </p>
                <p className="text-xs sm:text-sm text-lumi-muted mt-2">
                  14-day free trial · Cancel anytime
                </p>
              </div>

              <Link href="/checkout" className="w-full sm:w-auto">
                <Button size="lg" fullWidth className="sm:min-w-[220px]">
                  Buy Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        <footer className="py-6 sm:py-8 text-center text-[10px] sm:text-xs text-lumi-subtle px-4">
          © {new Date().getFullYear()} Lumi. All rights reserved.
        </footer>
      </main>
    </div>
  );
}