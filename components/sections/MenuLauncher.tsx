"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { menuOrder, menus, type MenuKey } from "@/data/menus";
import type { Dictionary, Locale } from "@/lib/i18n";

export function MenuLauncher({ lang, t }: { lang: Locale; t: Dictionary["cappella"] }) {
  const [active, setActive] = useState<MenuKey | null>(null);
  const menu = active ? menus[active] : null;
  const close = () => setActive(null);

  return (
    <>
      <ul className="flex flex-wrap gap-2.5">
        {menuOrder.map((key) => (
          <li key={key}>
            <button
              type="button"
              onClick={() => setActive(key)}
              className="btn btn-sm btn-outline gap-2"
              aria-haspopup="dialog"
            >
              <BookOpen aria-hidden className="size-3.5 text-terracotta" />
              {t.menus[key]}
            </button>
          </li>
        ))}
      </ul>

      <Modal open={active !== null} onClose={close} labelledBy="menu-title" className="w-[min(56rem,calc(100%-1.5rem))]">
        {menu && active ? (
          <div className="grid max-h-[88svh] overflow-hidden bg-ivory text-charcoal md:grid-cols-5">
            <div className="relative hidden md:col-span-2 md:block">
              <Image src={menu.image.src} alt={menu.image.alt[lang]} fill sizes="22rem" className="object-cover" />
            </div>
            <div className="relative overflow-y-auto p-7 sm:p-10 md:col-span-3">
              <button
                type="button"
                onClick={close}
                aria-label={t.menuModal.close}
                className="absolute right-4 top-4 grid size-10 place-items-center text-muted hover:text-charcoal"
              >
                <X className="size-5" />
              </button>
              <p className="eyebrow">La Cappella</p>
              <h3 id="menu-title" className="display mt-4 text-4xl sm:text-5xl">
                {t.menus[active]}
              </h3>
              <ul className="mt-8 divide-y divide-sand">
                {menu.items.map((dish) => (
                  <li key={dish.name} className="py-4">
                    <p className="font-serif text-2xl italic">{dish.name}</p>
                    <p className="mt-1 text-sm text-muted">{dish.description[lang]}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-muted">{t.menuModal.sample}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {menu.pdfUrl ? (
                  <a href={menu.pdfUrl[lang]} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    {t.menuModal.pdf}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                ) : null}
                {menu.externalUrl ? (
                  <a href={menu.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    {t.menuModal.external}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                ) : null}
                <a href="#reserve" onClick={close} className="btn btn-primary">
                  {t.menuModal.reserve}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
