"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/auth";

interface AuthContextValue {
  user: SessionUser | null;
  heroAccounts: SessionUser[];
  isSwitching: boolean;
  switchDemoUser: (customerCode: string) => Promise<void>;
  logoutDemoUser: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  initialUser,
  heroAccounts,
  children,
}: {
  initialUser: SessionUser | null;
  heroAccounts: SessionUser[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [isSwitching, setIsSwitching] = useState(false);

  const switchDemoUser = useCallback(
    async (customerCode: string) => {
      setIsSwitching(true);
      try {
        const res = await fetch("/api/auth/demo-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customerCode }),
        });
        const data = (await res.json()) as { ok?: boolean; user?: SessionUser };
        if (res.ok && data.user) {
          setUser(data.user);
          router.refresh();
        }
      } finally {
        setIsSwitching(false);
      }
    },
    [router]
  );

  const logoutDemoUser = useCallback(async () => {
    setIsSwitching(true);
    try {
      const res = await fetch("/api/auth/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logout: true }),
      });
      if (res.ok) {
        setUser(null);
        router.refresh();
      }
    } finally {
      setIsSwitching(false);
    }
  }, [router]);

  const refreshUser = useCallback(async () => {
    const res = await fetch("/api/auth/me");
    if (res.ok) {
      const data = (await res.json()) as { user: SessionUser | null };
      setUser(data.user);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        heroAccounts,
        isSwitching,
        switchDemoUser,
        logoutDemoUser,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
