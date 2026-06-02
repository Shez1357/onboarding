"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/Input";
import { StepHeader } from "@/components/ui/StepHeader";
import { PhoneOption, SetupData } from "@/types";

interface Props {
  data: SetupData;
  update: (p: Partial<SetupData>) => void;
}

const options: {
  id: PhoneOption;
  title: string;
  description: string;
  recommended?: boolean;
}[] = [
  {
    id: "new",
    title: "Get a new dedicated AI number",
    description:
      "We'll provision a local number. Callers reach Lumi directly — the cleanest setup.",
    recommended: true,
  },
  {
    id: "forward",
    title: "Forward my existing number",
    description:
      "Keep your current business line and forward calls to Lumi when you're busy.",
  },
];

export function StepPhone({ data, update }: Props) {
  return (
    <div className="min-w-0">
      <StepHeader
        title="Phone setup"
        subtitle="How should callers reach your AI receptionist?"
      />

      <div className="space-y-3 sm:space-y-4 max-w-xl">
        {options.map((opt) => {
          const selected = data.phoneOption === opt.id;
          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => update({ phoneOption: opt.id })}
              className={[
                "w-full min-w-0 text-left rounded-2xl border p-4 sm:p-5 transition-all duration-200",
                selected
                  ? "border-lumi-fg bg-lumi-surface ring-1 ring-lumi-fg"
                  : "border-lumi-border bg-lumi-elevated hover:border-lumi-border-hover",
              ].join(" ")}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className={[
                    "w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center",
                    selected ? "border-lumi-fg" : "border-lumi-border-hover",
                  ].join(" ")}
                  aria-hidden
                >
                  {selected && (
                    <motion.div
                      layoutId="phone-dot"
                      className="w-2.5 h-2.5 rounded-full bg-lumi-fg"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm sm:text-base font-semibold text-lumi-fg">
                    {opt.title}
                  </p>
                  <p className="text-xs sm:text-sm text-lumi-muted mt-1 leading-relaxed">
                    {opt.description}
                  </p>
                </div>
                {opt.recommended && (
                  <span
                    className="shrink-0 self-end inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-600 dark:text-emerald-400"
                    title="Recommended"
                  >
                    <svg
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Recommended
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}

        {data.phoneOption === "forward" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="pt-2"
          >
            <Input
              label="Your current number"
              type="tel"
              placeholder="07XXX XXXXXX"
              value={data.existingNumber}
              onChange={(e) => update({ existingNumber: e.target.value })}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}