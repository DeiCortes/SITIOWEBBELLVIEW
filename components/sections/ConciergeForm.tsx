"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import { mailtoUrl, openExternal, whatsappUrl } from "@/lib/booking";
import {
  CONCIERGE_EVENT,
  conciergeCategories,
  type ConciergeCategory,
  type ConciergePreset,
} from "@/lib/concierge";
import { fmt, type Dictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Fields = { name: string; phone: string; email: string; date: string; guests: string; notes: string };
const empty: Fields = { name: "", phone: "", email: "", date: "", guests: "", notes: "" };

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

export function ConciergeForm({ t }: { t: Dictionary["concierge"] }) {
  const id = useId();
  const [category, setCategory] = useState<ConciergeCategory>("dinner");
  const [fields, setFields] = useState<Fields>(empty);
  const [error, setError] = useState(false);

  // Other sections can preselect a category ("Plan a private dinner", gift amounts, suites...).
  useEffect(() => {
    const onPreset = (event: Event) => {
      const { category: next, notes } = (event as CustomEvent<ConciergePreset>).detail;
      setCategory(next);
      if (notes) setFields((f) => ({ ...f, notes }));
    };
    window.addEventListener(CONCIERGE_EVENT, onPreset);
    return () => window.removeEventListener(CONCIERGE_EVENT, onPreset);
  }, []);

  const update = (key: keyof Fields) => (event: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [key]: event.target.value }));
    if (error) setError(false);
  };

  const valid = fields.name.trim() !== "" && (fields.phone.trim() !== "" || fields.email.trim() !== "");
  const message = buildMessage(t, category, fields);
  const subject = fmt(t.message.subject, { category: t.categories[category] });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!valid) {
      setError(true);
      return;
    }
    openExternal(whatsappUrl(message));
  };

  return (
    <form onSubmit={onSubmit} noValidate className="bg-ivory p-6 shadow-[0_30px_70px_-40px_rgb(28_25_23/0.45)] sm:p-10">
      <fieldset>
        <legend className="field-label">{t.categoryLabel}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {conciergeCategories.map((key) => (
            <label
              key={key}
              className={cn(
                "btn btn-sm cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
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
          <input id={`${id}-email`} type="email" className="field-input" autoComplete="email" value={fields.email} onChange={update("email")} />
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
      </div>

      {error ? (
        <p role="alert" className="mt-6 text-sm text-terracotta">
          {t.error}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-primary">
          <Send aria-hidden className="size-4" />
          {t.submit}
        </button>
        <p className="text-sm text-muted">
          {t.emailFallback}{" "}
          <a href={mailtoUrl(subject, message)} className="link-line pb-0.5 font-semibold text-charcoal">
            {t.emailLink}
          </a>
        </p>
      </div>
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
