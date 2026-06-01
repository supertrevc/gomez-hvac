import { NextResponse } from "next/server";
import { z } from "zod";
import { BUSINESS } from "@/lib/constants";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().min(1).max(120),
  phone: z.string().min(10).max(40).regex(/^[0-9\s().+\-]+$/),
  email: z.string().email().max(160).optional().or(z.literal("")),
  location: z.string().max(160).optional().or(z.literal("")),
  service: z.string().min(1).max(80),
  message: z.string().max(2000).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")),
});

// Naive in-memory rate limit — best-effort on a single server instance.
// For production on Cloudflare Pages, swap for a KV-backed limiter.
const recent = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function getClientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  recent.set(ip, list);
  return list.length > MAX_PER_WINDOW;
}

async function sendLead(payload: z.infer<typeof schema>) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const RECIPIENT = process.env.LEAD_EMAIL ?? BUSINESS.email;

  // [PLACEHOLDER: hook this up to a real email service (Resend, Postmark, SendGrid)
  // and an SMS notification (Twilio) before launch. Wire env vars in Cloudflare
  // Pages dashboard.]
  if (!RESEND_API_KEY) {
    console.log("[contact] No RESEND_API_KEY — logging lead instead.", {
      to: RECIPIENT,
      ...payload,
    });
    return;
  }

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: `Gomez Heating & Air <leads@${new URL(BUSINESS.siteUrl).hostname}>`,
      to: [RECIPIENT],
      reply_to: payload.email || undefined,
      subject: `New lead — ${payload.service} — ${payload.name}`,
      text: [
        `Name:     ${payload.name}`,
        `Phone:    ${payload.phone}`,
        `Email:    ${payload.email || "—"}`,
        `Location: ${payload.location || "—"}`,
        `Service:  ${payload.service}`,
        ``,
        `Message:`,
        payload.message || "(none)",
      ].join("\n"),
    }),
  });
}

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Try again in a minute." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    // Honeypot tripped — silently succeed so the bot doesn't retry.
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  try {
    await sendLead(parsed.data);
  } catch (err) {
    console.error("[contact] sendLead failed", err);
    return NextResponse.json(
      { error: "Could not send. Please call us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
