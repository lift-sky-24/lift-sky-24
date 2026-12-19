// Very small admin login: one password (ADMIN_PASSWORD) and a signed cookie. No user database needed.
import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "ls24_admin";
const secret = () => process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

const sign = () => crypto.createHmac("sha256", secret()).update("liftsky24-admin-session").digest("hex");

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

export const passwordMatches = (input) => adminConfigured() && safeEqual(crypto.createHash("sha256").update(String(input)).digest("hex"), crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD).digest("hex"));

export const sessionValue = () => sign();

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const jar = await cookies();
  const value = jar.get(ADMIN_COOKIE)?.value;
  return Boolean(value) && safeEqual(value, sign());
}
