import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Internal tools (lead engine, review kit builder and their APIs) sit behind a
 * browser password prompt. Credentials live in env vars, never in the code:
 *   ADMIN_USER, ADMIN_PASSWORD
 * Without them set, the tools are closed to everyone.
 */
function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function deny(message: string) {
  return new NextResponse(message, {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Arqora internal", charset="UTF-8"', "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}

export function proxy(request: NextRequest) {
  const user = process.env.ADMIN_USER;
  const pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return deny("Internal tools are not configured.");

  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return deny("Sign in required.");

  let given = "";
  try {
    given = atob(header.slice(6));
  } catch {
    return deny("Sign in required.");
  }
  const i = given.indexOf(":");
  if (i < 0 || !same(given.slice(0, i), user) || !same(given.slice(i + 1), pass)) return deny("Wrong username or password.");

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "no-store");
  return res;
}

export const config = {
  matcher: ["/leads", "/leads/:path*", "/reviews", "/reviews/:path*", "/api/leads/:path*"],
};
