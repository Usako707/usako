import { cookies } from "next/headers";
import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const ADMIN_COOKIE_NAME = "admin-token";
const JWT_ALGORITHM = "HS256";

function getSecret(): Uint8Array {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "JWT_SECRET is missing or too short. Generate one with at least 32 hex chars.",
    );
  }
  return new TextEncoder().encode(secret);
}

export type AdminPayload = JWTPayload & {
  userId: number;
  email: string;
  role: "ADMIN";
};

export async function createAdminToken(payload: {
  userId: number;
  email: string;
}): Promise<string> {
  return await new SignJWT({ ...payload, role: "ADMIN" })
    .setProtectedHeader({ alg: JWT_ALGORITHM })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifyAdminToken(
  token: string,
): Promise<AdminPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: [JWT_ALGORITHM],
    });
    if (payload.role !== "ADMIN") return null;
    return payload as AdminPayload;
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<AdminPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return await verifyAdminToken(token);
}

export async function isAuthenticated(): Promise<boolean> {
  return (await getCurrentAdmin()) !== null;
}
