"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/lib/auth";

interface LoginResult {
  ok: boolean;
  error?: string;
  user?: SessionUser;
}

interface AuthContextValue {
  user: SessionUser | null;
  isSubmitting: boolean;
  login: (input: {
    email: string;
    password: string;
    portal: "customer" | "admin";
  }) => Promise<LoginResult>;
  signup: (input: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<LoginResult>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  initialUser,
  children,
}: {
  initialUser: SessionUser | null;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(initialUser);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const login = useCallback(
    async (input: {
      email: string;
      password: string;
      portal: "customer" | "admin";
    }): Promise<LoginResult> => {
      setIsSubmitting(true);
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          user?: SessionUser;
        };
        if (!res.ok || !data.user) {
          return { ok: false, error: data.error ?? "Sign-in failed." };
        }
        setUser(data.user);
        router.refresh();
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Network error during sign-in." };
      } finally {
        setIsSubmitting(false);
      }
    },
    [router]
  );

  const signup = useCallback(
    async (input: {
      name: string;
      email: string;
      phone: string;
      password: string;
    }): Promise<LoginResult> => {
      setIsSubmitting(true);
      try {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          user?: SessionUser;
        };
        if (!res.ok || !data.user) {
          return { ok: false, error: data.error ?? "Sign-up failed." };
        }
        setUser(data.user);
        router.refresh();
        return { ok: true, user: data.user };
      } catch {
        return { ok: false, error: "Network error during sign-up." };
      } finally {
        setIsSubmitting(false);
      }
    },
    [router]
  );

  const logout = useCallback(async () => {
    setIsSubmitting(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/");
      router.refresh();
    } finally {
      setIsSubmitting(false);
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
        isSubmitting,
        login,
        signup,
        logout,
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
