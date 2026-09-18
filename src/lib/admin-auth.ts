import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "iris_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  return process.env.ADMIN_SECRET || "";
}

function user() {
  return process.env.ADMIN_USER || "";
}

function password() {
  return process.env.ADMIN_PASSWORD || "";
}

export function adminConfigured() {
  return Boolean(secret() && user() && password());
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function verifyCredentials(name: string, pass: string) {
  if (!adminConfigured()) return false;
  return safeEqual(name, user()) && safeEqual(pass, password());
}

export function createSessionToken() {
  const exp = Date.now() + MAX_AGE * 1000;
  const nonce = randomBytes(8).toString("hex");
  const payload = `${user()}.${exp}.${nonce}`;
  return `${payload}.${sign(payload)}`;
}

export function readSessionToken(token: string | undefined) {
  if (!token || !adminConfigured()) return false;
  const parts = token.split(".");
  if (parts.length !== 4) return false;
  const [name, exp, nonce, mac] = parts;
  if (!name || !exp || !nonce || !mac) return false;
  if (!safeEqual(name, user())) return false;
  if (Number(exp) < Date.now()) return false;
  const payload = `${name}.${exp}.${nonce}`;
  return safeEqual(mac, sign(payload));
}

export async function isAdminSession() {
  const jar = await cookies();
  return readSessionToken(jar.get(COOKIE)?.value);
}

export async function setAdminCookie(token: string) {
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearAdminCookie() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
