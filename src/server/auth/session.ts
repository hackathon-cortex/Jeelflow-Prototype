import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { ensureSeeded, prisma } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  signJwtToken,
  verifyJwtToken,
  type UserRole,
} from "@/server/auth/jwt";

export type { UserRole };

export interface SessionUser {
  userId: string;
  id: string;
  role: UserRole;
  customerId: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface CreateSessionInput {
  id: string;
  role: UserRole;
  customerId: string;
}

/**
 * Signs a 7-day JWT ({ sub: userId, role, customerId }) with `jose`
 * and stores it in the httpOnly `jf_session` cookie.
 */
export async function createSession(user: CreateSessionInput): Promise<string> {
  const token = await signJwtToken({
    sub: user.id,
    role: user.role,
    customerId: user.customerId,
  });

  const headerStore = await headers();
  const forwardedProto = headerStore.get("x-forwarded-proto");
  const host = headerStore.get("host") ?? "";
  const isLocalHttp =
    forwardedProto !== "https" &&
    (host.startsWith("localhost") || host.startsWith("127.0.0.1"));
  const useSecureCookie =
    process.env.NODE_ENV === "production" && !isLocalHttp;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: useSecureCookie,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  return token;
}

/**
 * Reads the `jf_session` cookie, verifies the JWT signature and expiry,
 * loads the authoritative user record from SQLite, and returns it (or null).
 */
export async function getSession(): Promise<SessionUser | null> {
  await ensureSeeded();

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const payload = await verifyJwtToken(token);
  if (!payload) return null;

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      customerId: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
    },
  });

  if (!user) return null;

  return {
    userId: user.id,
    id: user.id,
    role: user.role as UserRole,
    customerId: user.customerId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt.toISOString(),
  };
}

/**
 * Clears the `jf_session` cookie.
 */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  cookieStore.delete("jf_demo_customer_code");
}

/**
 * Server Component guard: requires any signed-in user, otherwise redirects to /login.
 */
export async function requireUser(nextPath = "/account"): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  return session;
}

/**
 * Server Component guard: requires a specific role ("ADMIN" | "CUSTOMER").
 */
export async function requireRole(
  role: UserRole,
  nextPath = role === "ADMIN" ? "/admin/orders" : "/account"
): Promise<SessionUser> {
  const session = await getSession();
  if (!session) {
    if (role === "ADMIN") {
      redirect("/login?portal=admin");
    }
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }
  if (session.role !== role) {
    if (role === "ADMIN") {
      redirect("/login?portal=admin");
    }
    redirect("/forbidden");
  }
  return session;
}

/**
 * API route handler guard: enforces authentication (401).
 */
export async function requireApiUser(): Promise<
  { user: SessionUser } | { error: NextResponse }
> {
  const session = await getSession();
  if (!session) {
    return {
      error: NextResponse.json(
        { error: "Authentication required. Please sign in." },
        { status: 401 }
      ),
    };
  }
  return { user: session };
}

/**
 * API route handler guard: enforces authentication (401) and specific role (403).
 */
export async function requireApiRole(
  role?: UserRole
): Promise<{ user: SessionUser } | { error: NextResponse }> {
  const session = await getSession();
  if (!session) {
    return {
      error: NextResponse.json(
        { error: "Authentication required. Please sign in." },
        { status: 401 }
      ),
    };
  }
  if (role && session.role !== role) {
    return {
      error: NextResponse.json(
        { error: `Forbidden: ${role} access required.` },
        { status: 403 }
      ),
    };
  }
  return { user: session };
}
