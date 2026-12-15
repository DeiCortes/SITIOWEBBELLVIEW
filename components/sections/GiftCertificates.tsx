"use client";

import { useState } from "react";
import { ArrowRight, Bitcoin, Building2, CreditCard, Gift, Landmark } from "lucide-react";
import { ConciergeLink } from "@/components/ui/ConciergeLink";
import { Logo } from "@/components/layout/Logo";
import { Emphasis } from "@/components/ui/Emphasis";
import { site } from "@/data/site";
import { fmt, type Dictionary } from "@/lib/i18n";
import { cn, formatUSD } from "@/lib/utils";

const paymentIcons = [CreditCard, Landmark, Building2, Bitcoin];

export function GiftCertificates({ t }: { t: Dictionary["gifts"] }) {
  const [amount, setAmount] = useState<number>(100);
  const label = formatUSD(amount);

  return (
    <section id="gifts" aria-labelledby="gifts-title" className="section relative overflow-hidden bg-wine-dark text-white">
      <div aria-hidden className="azulejo-light absolute inset-0 opacity-[0.06]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow text-white">{t.eyebrow}</p>
          <h2 id="gifts-title" className="display mt-5 text-white text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">
            <Emphasis text={t.title} emClassName="text-white" />
          </h2>
          <p className="lead mt-6 text-white/70">{t.lead}</p>

          <fieldset className="mt-10">
            <legend className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              {t.amountLabel}
            </legend>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {site.giftAmounts.map((value) => {
                const selected = value === amount;
                return (
                  <label
                    key={value}
                    className={cn(
                      "flex h-12 cursor-pointer items-center justify-center border text-sm font-semibold tabular-nums transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white",
                      selected
                        ? "border-white bg-white text-wine"
                        : "border-white/25 text-white/85 hover:border-white hover:text-white",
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
            className="btn btn-light mt-8 w-full sm:w-auto"
          >
            {fmt(t.cta, { amount: label })}
            <ArrowRight aria-hidden className="size-4" />
          </ConciergeLink>
          <p className="mt-4 text-xs text-white/70">{t.validity}</p>
        </div>

        <div>
          {/* Certificate preview */}
          <div className="relative mx-auto aspect-[1.6/1] w-full max-w-lg bg-white p-2 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]">
            <div className="relative flex h-full flex-col justify-between border border-wine p-6 sm:p-8">
              <div aria-hidden className="azulejo absolute inset-y-0 right-0 w-1/3 opacity-30" />
              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Logo className="h-12" />
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.3em] text-muted">
                    {t.cardLabel}
                  </p>
                </div>
                <Gift aria-hidden className="size-6 text-wine" strokeWidth={1.3} />
              </div>
              <p className="relative font-sans text-6xl font-light tabular-nums text-wine sm:text-7xl" aria-live="polite">
                {label}
                <span className="ml-2 align-top text-sm font-sans font-semibold tracking-[0.2em] text-muted">USD</span>
              </p>
              <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-muted">
                La Cappella · BellView Historic Boutique Hotel
              </p>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-lg">
            <p className="text-[0.64rem] font-semibold uppercase tracking-[0.24em] text-white/60">{t.paymentsTitle}</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {t.payments.map((method, i) => {
                const Icon = paymentIcons[i] ?? CreditCard;
                return (
                  <li key={method} className="flex items-center gap-3 text-sm text-white/80">
                    <Icon aria-hidden className="size-4 shrink-0 text-white/70" strokeWidth={1.5} />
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
