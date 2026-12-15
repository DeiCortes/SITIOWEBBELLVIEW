"use client";

import { useEffect, useId, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { sendConciergeEmail } from "@/app/actions/concierge";
import { mailtoUrl, openExternal, whatsappUrl } from "@/lib/booking";
import {
  CONCIERGE_EVENT,
  conciergeCategories,
  presetConcierge,
  takePendingPreset,
  type ConciergeCategory,
  type ConciergePreset,
} from "@/lib/concierge";
import { fmt, type Dictionary, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Fields = { name: string; phone: string; email: string; date: string; guests: string; notes: string };
const empty: Fields = { name: "", phone: "", email: "", date: "", guests: "", notes: "" };
const EMAIL_RE = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

type Status = "idle" | "sent" | "failed";
type FormError = null | "general" | "email";

/** Builds the WhatsApp / email message body from the form fields. */
function buildMessage(t: Dictionary["concierge"], category: ConciergeCategory, f: Fields): string {
  const m = t.message;
  const details: Array<[string, string]> = [
    [m.request, t.categories[category]],
    [m.name, f.name],
    [m.phone, f.phone],
    [m.email, f.email],
    [m.date, f.date],
    [m.guests, f.guests],
    [m.notes, f.notes],
  ];
  const body = details
    .filter(([, value]) => value.trim() !== "")
    .map(([label, value]) => `${label}: ${value.trim()}`);
  return [m.greeting, "", ...body].join("\n");
}

export function ConciergeForm({ lang, t }: { lang: Locale; t: Dictionary["concierge"] }) {
  const id = useId();
  const [category, setCategory] = useState<ConciergeCategory>("dinner");
  const [fields, setFields] = useState<Fields>(empty);
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState<FormError>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const [pending, startTransition] = useTransition();

  // Other sections can preselect a category ("Plan a private dinner", gift amounts, suites...).
  useEffect(() => {
    const onPreset = (event: Event) => {
      const { category: next, notes } = (event as CustomEvent<ConciergePreset>).detail;
      setCategory(next);
      if (notes) setFields((f) => ({ ...f, notes }));
    };
    window.addEventListener(CONCIERGE_EVENT, onPreset);
    // Preset left by a button on another page (see goToConcierge).
    // Read inside the deferred callback so a cancelled effect run doesn't consume it.
    const timer = window.setTimeout(() => {
      const pending = takePendingPreset();
      if (pending) presetConcierge(pending);
    }, 0);
    return () => {
      window.removeEventListener(CONCIERGE_EVENT, onPreset);
      window.clearTimeout(timer);
    };
  }, []);

  const update = (key: keyof Fields) => (event: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: event.target.value }));
    if (error) setError(null);
    if (status !== "idle") setStatus("idle");
  };

  const message = buildMessage(t, category, fields);
  const subject = fmt(t.message.subject, { category: t.categories[category] });
  const isWedding = category === "wedding";

  const sendWhatsApp = () => {
    const valid = fields.name.trim() !== "" && (fields.phone.trim() !== "" || fields.email.trim() !== "");
    if (!valid) return setError("general");
    openExternal(whatsappUrl(message));
  };

  const sendEmail = () => {
    if (fields.name.trim() === "" || !EMAIL_RE.test(fields.email.trim())) return setError("email");
    startTransition(async () => {
      const result = await sendConciergeEmail({ lang, category, website, ...fields }).catch(
        () => ({ ok: false, reason: "failed" }) as const,
      );
      if (result.ok) {
        setSentTo({ name: fields.name.trim(), email: fields.email.trim() });
        setStatus("sent");
        setFields(empty);
      } else if (result.reason === "not-configured") {
        // Email sending is not set up on this server yet: hand over to the guest's mail app.
        window.location.href = mailtoUrl(subject, message);
      } else if (result.reason === "invalid") {
        setError("email");
      } else {
        setStatus("failed");
      }
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const via = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "email") sendEmail();
    else sendWhatsApp();
  };

  const emailButton = (primary: boolean) => (
    <button
      type="submit"
      value="email"
      disabled={pending}
      className={cn("btn", primary ? "btn-primary" : "btn-outline", pending && "cursor-wait opacity-70")}
    >
      <Mail aria-hidden className="size-4" />
      {pending ? t.sending : t.submitEmail}
    </button>
  );
  const whatsappButton = (primary: boolean) => (
    <button type="submit" value="whatsapp" className={cn("btn", primary ? "btn-primary" : "btn-outline")}>
      <Send aria-hidden className="size-4" />
      {t.submit}
    </button>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="bg-white p-6 shadow-[0_30px_70px_-40px_rgb(31_31_31/0.45)] sm:p-10">
      <fieldset>
        <legend className="field-label">{t.categoryLabel}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {conciergeCategories.map((key) => (
            <label
              key={key}
              className={cn(
                "btn btn-sm cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-wine",
                category === key ? "btn-dark" : "btn-outline",
              )}
            >
              <input
                type="radio"
                name="concierge-category"
                value={key}
                checked={category === key}
                onChange={() => setCategory(key)}
                className="sr-only"
              />
              {t.categories[key]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field id={`${id}-name`} label={t.name} className="sm:col-span-2">
          <input id={`${id}-name`} className="field-input" autoComplete="name" value={fields.name} onChange={update("name")} required />
        </Field>
        <Field id={`${id}-phone`} label={t.phone}>
          <input id={`${id}-phone`} type="tel" className="field-input" autoComplete="tel" value={fields.phone} onChange={update("phone")} />
        </Field>
        <Field id={`${id}-email`} label={t.email}>
          <input
            id={`${id}-email`}
            type="email"
            className="field-input"
            autoComplete="email"
            value={fields.email}
            onChange={update("email")}
            required={isWedding}
            aria-invalid={error === "email" || undefined}
          />
        </Field>
        <Field id={`${id}-date`} label={t.date}>
          <input id={`${id}-date`} type="date" className="field-input" value={fields.date} onChange={update("date")} />
        </Field>
        <Field id={`${id}-guests`} label={t.guests}>
          <input
            id={`${id}-guests`}
            type="number"
            inputMode="numeric"
            min={1}
            max={140}
            className="field-input"
            value={fields.guests}
            onChange={update("guests")}
          />
        </Field>
        <Field id={`${id}-notes`} label={t.notes} className="sm:col-span-2">
          <textarea
            id={`${id}-notes`}
            className="field-input"
            rows={3}
            placeholder={t.notesPlaceholder}
            value={fields.notes}
            onChange={update("notes")}
          />
        </Field>
        {/* Honeypot for bots: hidden from people and assistive technology. */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-6 text-sm text-wine">
          {error === "email" ? t.emailError : t.error}
        </p>
      ) : null}

      {status === "sent" ? (
        <p role="status" className="mt-6 flex items-start gap-3 bg-blush p-4 text-sm text-ink">
          <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-wine" />
          {fmt(t.sent, sentTo)}
        </p>
      ) : null}
      {status === "failed" ? (
        <p role="alert" className="mt-6 text-sm text-wine">
          {t.sendFailed}{" "}
          <a href={mailtoUrl(subject, message)} className="link-line pb-0.5 font-semibold">
            {t.openMailApp}
          </a>
          .
        </p>
      ) : null}

      {isWedding ? (
        <div className="mt-8 border-l-2 border-wine bg-blush/70 p-5">
          <p className="flex items-start gap-3 text-sm leading-relaxed text-ink">
            <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-wine" />
            {t.weddingHint}
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {emailButton(true)}
            {whatsappButton(false)}
          </div>
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {whatsappButton(true)}
          <p className="text-sm text-muted">
            {t.emailFallback}{" "}
            <button
              type="submit"
              value="email"
              disabled={pending}
              className="link-line cursor-pointer pb-0.5 font-semibold text-ink disabled:cursor-wait"
            >
              {pending ? t.sending : t.emailLink}
            </button>
          </p>
        </div>
      )}
      <p className="mt-6 text-xs text-muted">{t.privacy}</p>
    </form>
  );
}

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
    </div>
  );
}
