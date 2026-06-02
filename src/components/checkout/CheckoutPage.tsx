"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TopBar } from "@/components/layout/TopBar";
import { useAuth } from "@/contexts/AuthContext";
import { MONTHLY_PRICE } from "@/types";

type Phase = "form" | "processing" | "success";

export function CheckoutPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [phase, setPhase] = useState<Phase>("form");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  const formatCard = (v: string) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ")
      .trim();

  const formatExpiry = (v: string) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length >= 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPhase("processing");
    setTimeout(() => {
      setPhase("success");
      login(email);
      setTimeout(() => router.replace("/setup"), 1400);
    }, 2000);
  };

  const valid =
    email.includes("@") &&
    name.trim().length > 0 &&
    cardNumber.replace(/\s/g, "").length >= 16 &&
    expiry.length >= 5 &&
    cvc.length >= 3;

  return (
    <div className="min-h-dvh flex flex-col bg-lumi-bg">
      <TopBar showSignIn={false} />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="w-full max-w-lg mx-auto min-w-0">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-lumi-muted hover:text-lumi-fg transition-colors mb-8 sm:mb-10"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>

          <AnimatePresence mode="wait">
            {phase === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-lumi-fg mb-2">
                  Complete your order
                </h1>
                <p className="text-sm sm:text-base text-lumi-muted mb-8 sm:mb-10">
                  Start your 14-day free trial. You won&apos;t be charged today.
                </p>

                <div className="rounded-2xl border border-lumi-border bg-lumi-elevated p-5 sm:p-6 mb-8 shadow-[var(--shadow)]">
                  <div className="flex justify-between items-baseline gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-lumi-fg">Lumi Pro</p>
                      <p className="text-xs text-lumi-muted mt-0.5 truncate">
                        AI Receptionist · Monthly
                      </p>
                    </div>
                    <p className="text-xl sm:text-2xl font-semibold text-lumi-fg tabular-nums shrink-0">
                      £{MONTHLY_PRICE}
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  <Input
                    label="Email"
                    type="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                  <Input
                    label="Full name"
                    placeholder="Jordan Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                  />

                  <div className="pt-2">
                    <p className="text-sm font-medium text-lumi-fg mb-4">
                      Payment details
                    </p>
                    <div
                      className="rounded-2xl p-5 sm:p-6 mb-5 bg-lumi-fg text-lumi-accent-fg"
                      aria-hidden
                    >
                      <p className="text-[10px] uppercase tracking-widest opacity-50 mb-4">
                        Card
                      </p>
                      <p className="font-mono text-base sm:text-lg tracking-widest mb-5 break-all">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </p>
                      <div className="flex justify-between text-xs opacity-70 gap-4">
                        <span className="truncate">{name || "YOUR NAME"}</span>
                        <span className="shrink-0">{expiry || "MM / YY"}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-lumi-muted mb-1.5">
                          Card number
                        </label>
                        <input
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(formatCard(e.target.value))}
                          placeholder="4242 4242 4242 4242"
                          className="w-full min-w-0 h-11 sm:h-12 px-4 rounded-xl bg-lumi-elevated border border-lumi-border text-lumi-fg text-sm focus:border-lumi-fg focus:ring-4 focus:ring-[var(--ring)] outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <label className="block text-xs font-medium text-lumi-muted mb-1.5">
                            Expiry
                          </label>
                          <input
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                            placeholder="MM / YY"
                            className="w-full min-w-0 h-11 sm:h-12 px-4 rounded-xl bg-lumi-elevated border border-lumi-border text-lumi-fg text-sm focus:border-lumi-fg focus:ring-4 focus:ring-[var(--ring)] outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-lumi-muted mb-1.5">
                            CVC
                          </label>
                          <input
                            required
                            value={cvc}
                            onChange={(e) =>
                              setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                            }
                            placeholder="123"
                            className="w-full min-w-0 h-11 sm:h-12 px-4 rounded-xl bg-lumi-elevated border border-lumi-border text-lumi-fg text-sm focus:border-lumi-fg focus:ring-4 focus:ring-[var(--ring)] outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] sm:text-xs text-lumi-subtle text-center">
                    Secure demo checkout · No real charges
                  </p>

                  <Button type="submit" size="lg" fullWidth disabled={!valid}>
                    Start free trial — £{MONTHLY_PRICE}/mo after
                  </Button>
                </form>
              </motion.div>
            )}

            {phase === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-20 sm:py-32"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-lumi-border border-t-lumi-fg"
                  aria-hidden
                />
                <p className="mt-6 text-sm sm:text-base font-medium text-lumi-fg">
                  Processing payment…
                </p>
              </motion.div>
            )}

            {phase === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 sm:py-32 text-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-lumi-fg flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-lumi-accent-fg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-lg sm:text-xl font-semibold text-lumi-fg">
                  Payment successful
                </p>
                <p className="text-sm text-lumi-muted mt-2">
                  Taking you to setup…
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}