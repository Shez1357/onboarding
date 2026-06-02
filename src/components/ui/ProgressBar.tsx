"use client";

import { motion } from "framer-motion";
import { SETUP_STEPS } from "@/types";

interface ProgressBarProps {
  step: number;
}

export function ProgressBar({ step }: ProgressBarProps) {
  const progress = (step / SETUP_STEPS) * 100;

  return (
    <div className="w-full min-w-0 space-y-2">
      <div className="flex items-center justify-between text-[10px] sm:text-xs font-medium text-lumi-muted uppercase tracking-widest">
        <span>
          Step {step} of {SETUP_STEPS}
        </span>
        <span className="tabular-nums">{Math.round(progress)}%</span>
      </div>
      <div
        className="h-0.5 sm:h-1 w-full rounded-full bg-lumi-border overflow-hidden"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full rounded-full bg-lumi-fg"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        />
      </div>
    </div>
  );
}