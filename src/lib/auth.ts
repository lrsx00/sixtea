import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import { cookies } from "next/headers";

const secret = process.env.AUTH_SECRET;

if (!secret) {
  throw new Error("AUTH_SECRET is not set");
}

const secretKey = new TextEncoder().encode(secret);
const algorithm = "HS256" as const;

export async function encrypt(payload: JWTPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: algorithm })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secretKey);
}

export async function decrypt<T extends JWTPayload = JWTPayload>(
  token: string | undefined | null,
): Promise<T | null> {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify<T>(token, secretKey, {
      algorithms: [algorithm],
    });
    return payload;
  } catch {
    return null;
  }
}

export const SESSION_COOKIE_NAME = "admin_session";

export async function getSession<T extends JWTPayload = JWTPayload>(): Promise<T | null> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return decrypt<T>(token);
}
