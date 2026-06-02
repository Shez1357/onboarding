"use client";

import { motion } from "framer-motion";
import { StepHeader } from "@/components/ui/StepHeader";
import { GREETING_STYLES, GreetingStyle, SetupData, VoiceGender } from "@/types";

interface Props {
  data: SetupData;
  update: (p: Partial<SetupData>) => void;
}

const voices: { id: VoiceGender; label: string }[] = [
  { id: "female", label: "Female" },
  { id: "male", label: "Male" },
  { id: "neutral", label: "Neutral" },
];

export function StepGreeting({ data, update }: Props) {
  const active = GREETING_STYLES.find((g) => g.id === data.greetingStyle);

  return (
    <div className="min-w-0">
      <StepHeader
        title="Greeting & voice"
        subtitle="Choose how Lumi sounds when answering your calls."
      />

      <p className="text-xs font-medium uppercase tracking-widest text-lumi-muted mb-3">
        Greeting style
      </p>
      <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 sm:mb-10">
        {GREETING_STYLES.map((style) => (
          <button
            key={style.id}
            type="button"
            onClick={() => update({ greetingStyle: style.id as GreetingStyle })}
            className={[
              "px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
              data.greetingStyle === style.id
                ? "bg-lumi-fg text-lumi-accent-fg"
                : "bg-lumi-surface border border-lumi-border text-lumi-muted hover:border-lumi-border-hover hover:text-lumi-fg",
            ].join(" ")}
          >
            {style.label}
          </button>
        ))}
      </div>

      {active && (
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-lumi-surface border border-lumi-border p-5 sm:p-6 mb-8 sm:mb-10"
        >
          <p className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-lumi-muted mb-3">
            Preview
          </p>
          <p className="text-sm sm:text-base text-lumi-fg leading-relaxed italic">
            &ldquo;{active.preview}&rdquo;
          </p>
        </motion.div>
      )}

      <p className="text-xs font-medium uppercase tracking-widest text-lumi-muted mb-3">
        Voice
      </p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-sm">
        {voices.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => update({ voiceGender: v.id })}
            className={[
              "py-3 sm:py-3.5 rounded-xl text-sm font-medium transition-all duration-200",
              data.voiceGender === v.id
                ? "bg-lumi-fg text-lumi-accent-fg"
                : "bg-lumi-elevated border border-lumi-border text-lumi-muted hover:border-lumi-border-hover",
            ].join(" ")}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}