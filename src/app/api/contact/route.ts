/**
 * Website enquiries. Emails every enquiry to the team through Resend (https://resend.com).
 *
 * Set in Vercel → Settings → Environment Variables:
 *   RESEND_API_KEY  (required)  the Resend API key
 *   CONTACT_TO      (optional)  extra addresses for enquiries, comma-separated. The site's main email
 *                               (info@arqoratech.com) and adhiyogsystems@gmail.com always get a copy.
 *                               Each address gets its own email, so one failing address never blocks the others.
 *   CONTACT_FROM    (optional)  sender, default "Arqora Website <onboarding@resend.dev>".
 *                               onboarding@resend.dev only delivers to the Resend account's own email;
 *                               verify arqoratech.com in Resend to send from e.g. hello@arqoratech.com.
 *
 * Without a key it answers 503 and the form falls back to WhatsApp / email, so no enquiry is lost.
 */

import { site } from "@/lib/site";

const limits = { name: 80, business: 120, contact: 120, interest: 80, budget: 60, message: 3000, lang: 4, page: 200 } as const;
type Field = keyof typeof limits;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Simple per-instance throttle: at most 5 enquiries per IP per 10 minutes.
const hits = new Map<string, number[]>();
function throttled(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const v = {} as Record<Field, string>;
  for (const k of Object.keys(limits) as Field[]) v[k] = typeof body[k] === "string" ? (body[k] as string).trim().slice(0, limits[k]) : "";

  if (!v.name || !v.contact || v.message.length < 5) return Response.json({ ok: false, error: "missing" }, { status: 422 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) return Response.json({ ok: false, error: "slow-down" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: "not-configured" }, { status: 503 });

  const recipients = [...new Set([site.emergencyEmail, site.email, ...(process.env.CONTACT_TO ?? "").split(",")].map((e) => e.trim().toLowerCase()).filter(Boolean))];
  const from = process.env.CONTACT_FROM || "Arqora Website <onboarding@resend.dev>";
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.contact) ? v.contact : undefined;

  const rows: [string, string][] = [
    ["Name", v.name],
    ["Business", v.business],
    ["Email / phone", v.contact],
    ["Interested in", v.interest],
    ["Budget", v.budget],
    ["Language", v.lang],
    ["Page", v.page],
  ];
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#1c1308">
<h2 style="margin:0 0 12px">New enquiry from arqoratech.com</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .filter(([, x]) => x)
    .map(([l, x]) => `<tr><td style="color:#8a5a14;font-weight:bold">${l}</td><td>${esc(x)}</td></tr>`)
    .join("")}</table>
<p style="margin-top:16px;white-space:pre-wrap;border-top:1px solid #e0d2b9;padding-top:12px">${esc(v.message)}</p>
</div>`;
  const text = `${rows.filter(([, x]) => x).map(([l, x]) => `${l}: ${x}`).join("\n")}\n\n${v.message}`;

  const subject = `Website enquiry: ${v.name}${v.business ? ` · ${v.business}` : ""}`;
  // One email per inbox: if one address is rejected (e.g. a sender domain not yet verified), the others still arrive.
  const sent = await Promise.all(
    recipients.map((to) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    ),
  );

  if (!sent.some(Boolean)) return Response.json({ ok: false, error: "send-failed" }, { status: 502 });
  return Response.json({ ok: true });
}
