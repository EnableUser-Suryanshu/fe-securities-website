import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { contactSchema, type FieldErrors } from "@/lib/contact-schema";
import { contact } from "@/lib/site";

/**
 * Inquiry endpoint.
 * - Validates input with the same schema as the client.
 * - Delivers by SMTP when SMTP_HOST / SMTP_USER / SMTP_PASS are configured (see .env.example).
 * - Otherwise stores the inquiry in .data/inquiries.jsonl (useful for local development / review).
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: FieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof FieldErrors;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Honeypot tripped: pretend success so bots learn nothing.
    if (fieldErrors.company) return Response.json({ ok: true, reference: "FES-OK" });
    return Response.json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const data = parsed.data;
  const reference = `FES-${Date.now().toString(36).toUpperCase()}`;
  const record = { reference, receivedAt: new Date().toISOString(), ...data, company: undefined };

  try {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
      const nodemailer = await import("nodemailer");
      const transport = nodemailer.createTransport({
        host: SMTP_HOST,
        port: Number(SMTP_PORT ?? 587),
        secure: Number(SMTP_PORT) === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
      });
      const rows = [
        ["Reference", reference],
        ["Name", data.name],
        ["Email", data.email],
        ["Phone", data.phone || "—"],
        ["Topic", data.type],
        ...(data.interests.length ? [["Interested in", data.interests.join(", ")]] : []),
      ];
      await transport.sendMail({
        from: CONTACT_FROM_EMAIL ?? SMTP_USER,
        to: CONTACT_TO_EMAIL ?? "fes@fesecurities.in",
        replyTo: data.email,
        subject: `[Website inquiry] ${data.type} — ${data.name} (${reference})`,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${data.message || "(no message)"}`,
        html: `<table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>`,
      });
    } else if (process.env.VERCEL) {
      // Serverless hosting has no writable disk: without SMTP there is nowhere to deliver the message.
      console.warn(`[contact] Inquiry ${reference} not delivered: SMTP is not configured on this deployment.`);
      return Response.json(
        {
          ok: false,
          error: `Online enquiries are not connected yet. Please email fes@fesecurities.in or call 011-23350670 / ${contact.mobile}.`,
        },
        { status: 503 },
      );
    } else {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "inquiries.jsonl"), JSON.stringify(record) + "\n", "utf8");
      console.info(`[contact] Stored inquiry ${reference} locally (SMTP not configured).`);
    }
  } catch (err) {
    console.error("[contact] Delivery failed", err);
    return Response.json(
      { ok: false, error: "We couldn’t send your message right now. Please email fes@fesecurities.in or call 011-23350670." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, reference });
}
