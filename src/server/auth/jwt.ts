import { SignJWT, jwtVerify } from "jose";

export type UserRole = "ADMIN" | "CUSTOMER";

export const SESSION_COOKIE_NAME = "jf_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface SessionJwtPayload {
  sub: string;
  role: UserRole;
  customerId: string;
}

function resolveSessionSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET?.trim() ?? "";
  if (!secret || secret.length < 32) {
    throw new Error(
      "Fatal auth config error: SESSION_SECRET must be set and at least 32 characters long."
    );
  }
  return new TextEncoder().encode(secret);
}

// Fail loudly at boot if SESSION_SECRET is missing or shorter than 32 chars.
const SESSION_SECRET_KEY = resolveSessionSecret();

export async function signJwtToken(payload: SessionJwtPayload): Promise<string> {
  return new SignJWT({
    role: payload.role,
    customerId: payload.customerId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(SESSION_SECRET_KEY);
}

export async function verifyJwtToken(
  token: string | undefined | null
): Promise<SessionJwtPayload | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, SESSION_SECRET_KEY, {
      algorithms: ["HS256"],
    });

    if (
      typeof payload.sub !== "string" ||
      !payload.sub ||
      (payload.role !== "ADMIN" && payload.role !== "CUSTOMER") ||
      typeof payload.customerId !== "string" ||
      !payload.customerId
    ) {
      return null;
    }

    return {
      sub: payload.sub,
      role: payload.role,
      customerId: payload.customerId,
    };
  } catch {
    return null;
  }
}
