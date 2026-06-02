"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { StepHeader } from "@/components/ui/StepHeader";
import { SetupData } from "@/types";

interface Props {
  data: SetupData;
  update: (p: Partial<SetupData>) => void;
  onConnect: () => void;
}

export function StepCalendar({ data, update, onConnect }: Props) {
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      update({ calendarConnected: true });
      setConnecting(false);
      onConnect();
    }, 1500);
  };

  const handleSkip = () => {
    update({ calendarConnected: false });
    onConnect();
  };

  return (
    <div className="min-w-0">
      <StepHeader
        title="Connect Google Calendar"
        subtitle="This powers automatic meeting booking — Lumi's most valuable feature."
      />

      <div className="rounded-2xl sm:rounded-3xl border-2 border-lumi-fg/10 bg-lumi-elevated p-6 sm:p-8 md:p-10 shadow-[var(--shadow-lg)] max-w-lg">
        <div className="flex items-center gap-4 mb-6 sm:mb-8">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-lumi-surface border border-lumi-border flex items-center justify-center shrink-0">
            <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" aria-hidden>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-sm sm:text-base font-semibold text-lumi-fg">
              Google Calendar
            </p>
            <p className="text-xs sm:text-sm text-lumi-muted mt-0.5">
              Sync availability & book meetings live on calls
            </p>
          </div>
        </div>

        {data.calendarConnected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3 p-4 rounded-xl bg-lumi-surface border border-lumi-border"
          >
            <div className="w-8 h-8 rounded-full bg-lumi-fg flex items-center justify-center shrink-0">
              <svg className="w-4 h-4 text-lumi-accent-fg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-sm font-medium text-lumi-fg">Calendar connected</p>
          </motion.div>
        ) : (
          <>
            <Button
              size="lg"
              fullWidth
              onClick={handleConnect}
              disabled={connecting}
              className="mb-4"
            >
              {connecting ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-lumi-accent-fg/30 border-t-lumi-accent-fg animate-spin" aria-hidden />
                  Connecting…
                </>
              ) : (
                "Connect with Google"
              )}
            </Button>
            <button
              type="button"
              onClick={handleSkip}
              className="w-full text-center text-sm text-lumi-muted hover:text-lumi-fg transition-colors py-2"
            >
              Skip for now
            </button>
          </>
        )}
      </div>

      {!data.calendarConnected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 sm:mt-8 flex gap-3 p-4 sm:p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-400/5 border border-amber-500/20 max-w-lg"
        >
          <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
          <p className="text-xs sm:text-sm text-lumi-muted leading-relaxed">
            <span className="font-medium text-lumi-fg">Heads up:</span> Without
            calendar sync, Lumi can&apos;t book meetings automatically. You can
            connect anytime from your dashboard.
          </p>
        </motion.div>
      )}
    </div>
  );
}