"use client";

import { motion } from "framer-motion";

interface StepHeaderProps {
  title: string;
  subtitle?: string;
}

export function StepHeader({ title, subtitle }: StepHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      className="mb-8 sm:mb-10 md:mb-12 space-y-2 sm:space-y-3"
    >
      <h1 className="text-2xl xs:text-3xl sm:text-4xl font-semibold tracking-tight text-lumi-fg leading-[1.15]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm sm:text-base md:text-lg text-lumi-muted leading-relaxed max-w-xl">
          {subtitle}
        </p>
      )}
    </motion.header>
  );
}