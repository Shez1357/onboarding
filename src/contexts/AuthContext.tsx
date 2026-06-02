"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { initialSetupData, SetupData } from "@/types";

interface AuthContextValue {
  isAuthenticated: boolean;
  hasCompletedSetup: boolean;
  setupData: SetupData;
  email: string;
  login: (email: string) => void;
  completeSetup: (data: SetupData) => void;
  updateSetup: (partial: Partial<SetupData>) => void;
  logout: () => void;
  hydrated: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_KEY = "lumi-auth";
const SETUP_KEY = "lumi-setup";

interface StoredAuth {
  email: string;
  hasCompletedSetup: boolean;
  setupData: SetupData;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedSetup, setHasCompletedSetup] = useState(false);
  const [email, setEmail] = useState("");
  const [setupData, setSetupData] = useState<SetupData>(initialSetupData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (raw) {
        const parsed: StoredAuth = JSON.parse(raw);
        setIsAuthenticated(true);
        setEmail(parsed.email);
        setHasCompletedSetup(parsed.hasCompletedSetup);
        setSetupData(parsed.setupData ?? initialSetupData);
      }
    } catch {
      localStorage.removeItem(AUTH_KEY);
    }
    setHydrated(true);
  }, []);

  const persist = useCallback(
    (auth: StoredAuth) => {
      localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
    },
    []
  );

  const login = useCallback(
    (userEmail: string) => {
      setIsAuthenticated(true);
      setEmail(userEmail);
      setHasCompletedSetup(false);
      setSetupData(initialSetupData);
      persist({
        email: userEmail,
        hasCompletedSetup: false,
        setupData: initialSetupData,
      });
    },
    [persist]
  );

  const updateSetup = useCallback(
    (partial: Partial<SetupData>) => {
      setSetupData((prev) => {
        const next = { ...prev, ...partial };
        if (isAuthenticated) {
          persist({
            email,
            hasCompletedSetup,
            setupData: next,
          });
        }
        return next;
      });
    },
    [email, hasCompletedSetup, isAuthenticated, persist]
  );

  const completeSetup = useCallback(
    (data: SetupData) => {
      setSetupData(data);
      setHasCompletedSetup(true);
      persist({
        email,
        hasCompletedSetup: true,
        setupData: data,
      });
    },
    [email, persist]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(SETUP_KEY);
    setIsAuthenticated(false);
    setHasCompletedSetup(false);
    setEmail("");
    setSetupData(initialSetupData);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        hasCompletedSetup,
        setupData,
        email,
        login,
        completeSetup,
        updateSetup,
        logout,
        hydrated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}