import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

const COOKIE = "ea_admin";
const SESSION_DAYS = 14;

function password() {
  return process.env.ADMIN_PASSWORD || "";
}

/** Signing key. Derived from the password, so changing it signs everyone out. */
function secret() {
  return createHash("sha256").update(`excel-academy-session:${password()}`).digest();
}

function sign(expires: string) {
  return createHmac("sha256", secret()).update(expires).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = createHash("sha256").update(a).digest();
  const right = createHash("sha256").update(b).digest();
  return timingSafeEqual(left, right);
}

export function adminConfigured() {
  return password().length >= 8;
}

export function checkPassword(candidate: string) {
  return adminConfigured() && safeEqual(candidate, password());
}

export async function startSession() {
  const expires = String(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  // A session check always belongs to a live request, never to a prerender.
  await connection();
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [expires, signature] = value.split(".");
  if (!expires || !signature) return false;
  if (!safeEqual(signature, sign(expires))) return false;
  return Number(expires) > Date.now();
}

/** Call at the top of every admin action, admin read and admin route. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Not signed in");
}

/** Small in-memory limiter: `limit` attempts per `windowMs` for a given key. */
const attempts = new Map<string, number[]>();
export function allow(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    attempts.set(key, recent);
    return false;
  }
  recent.push(now);
  attempts.set(key, recent);
  return true;
}
