"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { conciergeCategories, type ConciergeCategory } from "@/lib/concierge";
import { fmt, getDictionary, isLocale } from "@/lib/i18n";

/**
 * Sends a Concierge request by email from the server (SMTP), so the guest does not need
 * a mail app. Configure in .env.local (see .env.example):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, [SMTP_FROM], [CONCIERGE_EMAIL_TO]
 * Without SMTP settings it answers { ok: false, reason: "not-configured" } and the form
 * falls back to opening the guest's mail app.
 */

export type ConciergeEmailInput = {
  lang: string;
  category: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  guests: string;
  notes: string;
  /** Honeypot: real visitors never fill it. */
  website?: string;
};

export type ConciergeEmailResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "not-configured" | "rate-limited" | "failed" };

const EMAIL_RE = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;
const clean = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .trim()
    .slice(0, max);
const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

// Basic per-IP limit (per server instance): 5 messages every 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendConciergeEmail(input: ConciergeEmailInput): Promise<ConciergeEmailResult> {
  // Bots that fill the hidden field get a silent "success".
  if (clean(input?.website, 200)) return { ok: true };

  const lang = isLocale(String(input?.lang)) ? (input.lang as "en" | "es") : "en";
  const category = (conciergeCategories as readonly string[]).includes(String(input?.category))
    ? (input.category as ConciergeCategory)
    : null;
  const f = {
    name: oneLine(clean(input?.name, 120)),
    phone: oneLine(clean(input?.phone, 40)),
    email: oneLine(clean(input?.email, 160)),
    date: oneLine(clean(input?.date, 20)),
    guests: oneLine(clean(input?.guests, 6)),
    notes: clean(input?.notes, 3000),
  };
  if (!category || !f.name || !EMAIL_RE.test(f.email)) return { ok: false, reason: "invalid" };

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONCIERGE_EMAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return { ok: false, reason: "not-configured" };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return { ok: false, reason: "rate-limited" };

  const t = getDictionary(lang).concierge;
  const m = t.message;
  const rows: Array<[string, string]> = [
    [m.request, t.categories[category]],
    [m.name, f.name],
    [m.phone, f.phone],
    [m.email, f.email],
    [m.date, f.date],
    [m.guests, f.guests],
    [m.notes, f.notes],
    ["Language / Idioma", lang.toUpperCase()],
  ].filter(([, v]) => v !== "") as Array<[string, string]>;

  const text = [m.greeting, "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");
  const html = `<div style="font-family:Arial,sans-serif;color:#1f1f1f">
<h2 style="color:#6e1418;font-family:Georgia,serif;font-weight:normal">${escapeHtml(fmt(m.subject, { category: t.categories[category] }))}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#5c5757;vertical-align:top;white-space:nowrap"><b>${escapeHtml(k)}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table></div>`;

  try {
    const port = Number(SMTP_PORT || 465);
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transport.sendMail({
      from: SMTP_FROM || `BellView Concierge <${SMTP_USER}>`,
      to: CONCIERGE_EMAIL_TO || site.email,
      replyTo: { name: f.name, address: f.email },
      subject: `${fmt(m.subject, { category: t.categories[category] })} · ${f.name}`,
      text,
      html,
    });
    return { ok: true };
  } catch (error) {
    console.error("[concierge] email failed:", error instanceof Error ? error.message : error);
    return { ok: false, reason: "failed" };
  }
}
