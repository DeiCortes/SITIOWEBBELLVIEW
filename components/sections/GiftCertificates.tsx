"use client";

import { useState } from "react";
import { ArrowRight, Bitcoin, Building2, CreditCard, Gift, Landmark } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Emphasis } from "@/components/ui/Emphasis";
import { site } from "@/data/site";
import { fmt, type Dictionary } from "@/lib/i18n";
import { cn, formatUSD } from "@/lib/utils";

const paymentIcons = [CreditCard, Landmark, Building2, Bitcoin];

export function GiftCertificates({ t }: { t: Dictionary["gifts"] }) {
  const [amount, setAmount] = useState<number>(100);
  const label = formatUSD(amount);

  return (
    <section id="gifts" aria-labelledby="gifts-title" className="section relative overflow-hidden bg-charcoal text-ivory">
      <div aria-hidden className="azulejo absolute inset-0 opacity-[0.07]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow text-gold-light">{t.eyebrow}</p>
          <h2 id="gifts-title" className="display mt-5 text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">
            <Emphasis text={t.title} emClassName="text-gold-light" />
          </h2>
          <p className="lead mt-6 text-ivory/70">{t.lead}</p>

          <fieldset className="mt-10">
            <legend className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-ivory/60">
              {t.amountLabel}
            </legend>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {site.giftAmounts.map((value) => {
                const selected = value === amount;
                return (
                  <label
                    key={value}
                    className={cn(
                      "flex h-12 cursor-pointer items-center justify-center border text-sm font-semibold tabular-nums transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
                      selected
                        ? "border-gold bg-gold text-charcoal"
                        : "border-ivory/25 text-ivory/85 hover:border-gold-light hover:text-gold-light",
                    )}
                  >
                    <input
                      type="radio"
                      name="gift-amount"
                      value={value}
                      checked={selected}
                      onChange={() => setAmount(value)}
                      className="sr-only"
                    />
                    {formatUSD(value)}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <ConciergeLink
            category="gift"
            notes={fmt(t.conciergeNote, { amount: label })}
            className="btn btn-primary mt-8 w-full sm:w-auto"
          >
            {fmt(t.cta, { amount: label })}
            <ArrowRight aria-hidden className="size-4" />
          </ConciergeLink>
          <p className="mt-4 text-xs text-ivory/55">{t.validity}</p>
        </div>

        <div>
          {/* Certificate preview */}
          <div className="relative mx-auto aspect-[1.6/1] w-full max-w-lg bg-ivory p-2 text-charcoal shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
            <div className="relative flex h-full flex-col justify-between border border-gold p-6 sm:p-8">
              <div aria-hidden className="azulejo absolute inset-y-0 right-0 w-1/3 opacity-30" />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="font-serif text-2xl">
                    Bell<em className="italic">View</em>
                  </p>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-muted">
                    {t.cardLabel}
                  </p>
                </div>
                <Gift aria-hidden className="size-6 text-gold" strokeWidth={1.3} />
              </div>
              <p className="relative font-serif text-6xl text-terracotta sm:text-7xl" aria-live="polite">
                {label}
                <span className="ml-2 align-top text-sm font-sans font-semibold tracking-[0.2em] text-muted">USD</span>
              </p>
              <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted">
                La Cappella · BellView Historic Boutique Hotel
              </p>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-lg">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-ivory/60">{t.paymentsTitle}</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {t.payments.map((method, i) => {
                const Icon = paymentIcons[i] ?? CreditCard;
                return (
                  <li key={method} className="flex items-center gap-3 text-sm text-ivory/80">
                    <Icon aria-hidden className="size-4 shrink-0 text-gold" strokeWidth={1.5} />
                    {method}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
