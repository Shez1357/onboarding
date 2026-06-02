"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireSetupComplete?: boolean;
  redirectIfSetupComplete?: string;
  redirectIfAuthed?: string;
}

export function RouteGuard({
  children,
  requireAuth = false,
  requireSetupComplete = false,
  redirectIfSetupComplete,
  redirectIfAuthed,
}: RouteGuardProps) {
  const { isAuthenticated, hasCompletedSetup, hydrated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;

    if (redirectIfAuthed && isAuthenticated) {
      router.replace(
        hasCompletedSetup ? "/dashboard" : redirectIfAuthed
      );
      return;
    }

    if (requireAuth && !isAuthenticated) {
      router.replace("/checkout");
      return;
    }

    if (redirectIfSetupComplete && hasCompletedSetup) {
      router.replace(redirectIfSetupComplete);
      return;
    }

    if (requireSetupComplete && !hasCompletedSetup) {
      router.replace("/setup");
    }
  }, [
    hydrated,
    isAuthenticated,
    hasCompletedSetup,
    requireAuth,
    requireSetupComplete,
    redirectIfSetupComplete,
    redirectIfAuthed,
    router,
  ]);

  if (!hydrated) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-lumi-bg">
        <div
          className="w-8 h-8 rounded-full border-2 border-lumi-border border-t-lumi-fg animate-spin"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (redirectIfAuthed && isAuthenticated) return null;
  if (requireAuth && !isAuthenticated) return null;
  if (redirectIfSetupComplete && hasCompletedSetup) return null;
  if (requireSetupComplete && !hasCompletedSetup) return null;

  return <>{children}</>;
}