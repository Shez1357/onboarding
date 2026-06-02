"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { TopBar } from "@/components/layout/TopBar";
import { useAuth } from "@/contexts/AuthContext";

export function DashboardPage() {
  const { setupData, email, logout } = useAuth();

  return (
    <div className="min-h-dvh flex flex-col bg-lumi-bg">
      <TopBar
        showSignIn={false}
        right={
          <button
            type="button"
            onClick={() => {
              logout();
              window.location.href = "/";
            }}
            className="text-xs sm:text-sm text-lumi-muted hover:text-lumi-fg transition-colors"
          >
            Sign out
          </button>
        }
      />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl mx-auto min-w-0"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-lumi-muted mb-2">
            Dashboard
          </p>
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-lumi-fg mb-2">
            Welcome back
          </h1>
          <p className="text-sm sm:text-base text-lumi-muted mb-10 sm:mb-14">
            {setupData.companyName || "Your business"} · {email}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                label: "Calls today",
                value: "0",
                hint: "Lumi is standing by",
              },
              {
                label: "Meetings booked",
                value: setupData.calendarConnected ? "—" : "Off",
                hint: setupData.calendarConnected
                  ? "Calendar connected"
                  : "Connect calendar in settings",
              },
              {
                label: "Phone line",
                value: setupData.phoneOption === "new" ? "New number" : "Forwarded",
                hint: "Active",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-lumi-border bg-lumi-elevated p-5 sm:p-6 shadow-[var(--shadow)]"
              >
                <p className="text-xs text-lumi-muted uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl sm:text-3xl font-semibold text-lumi-fg mt-2 tabular-nums">
                  {card.value}
                </p>
                <p className="text-xs text-lumi-subtle mt-2">{card.hint}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-14 rounded-2xl border border-dashed border-lumi-border p-6 sm:p-8 text-center">
            <p className="text-sm sm:text-base font-medium text-lumi-fg mb-2">
              Interactive tutorial
            </p>
            <p className="text-xs sm:text-sm text-lumi-muted max-w-md mx-auto mb-6">
              Fine-tune greetings, routing rules, business hours, and more in
              the guided setup — coming in your full dashboard.
            </p>
            <Link href="/">
              <Button variant="secondary" size="sm">
                Back to home
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
    </div>
  );
}