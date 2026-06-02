"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function SetupSuccess() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
      className="flex flex-col items-center text-center px-4 sm:px-0 py-8 sm:py-12 min-w-0"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.1 }}
        className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-lumi-fg flex items-center justify-center mb-8 sm:mb-10"
        aria-hidden
      >
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10 text-lumi-accent-fg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <h1 className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-lumi-fg leading-tight mb-4 sm:mb-5">
        You&apos;re live!
      </h1>

      <p className="text-sm sm:text-lg text-lumi-muted leading-relaxed max-w-md mb-3">
        Your AI receptionist is now active and ready to take calls.
      </p>

      <p className="text-xs sm:text-sm text-lumi-subtle max-w-sm mb-10 sm:mb-14 leading-relaxed">
        Advanced settings can be configured later in your dashboard via our
        interactive tutorial.
      </p>

      <Link href="/dashboard" className="w-full max-w-xs sm:max-w-sm">
        <Button size="lg" fullWidth>
          Go to Dashboard
        </Button>
      </Link>
    </motion.div>
  );
}