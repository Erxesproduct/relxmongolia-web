'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/products?category=relx-devices', label: 'RELX' },
  { href: '/products?category=waka', label: 'WAKA' },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="bg-slate-950 px-4 py-1.5 text-center text-[11px] font-medium text-slate-200">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-bold text-sky-300">
            18+
          </span>
          <span>{BRAND.ageNotice}</span>
          <span className="hidden text-slate-500 sm:inline">•</span>
          <span className="hidden sm:inline">
            Улаанбаатарын 6 дүүрэгт 6,000₮ хүргэлт · Доод дүн 30,000₮
          </span>
        </span>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-9 w-auto rounded-lg object-contain"
          />
          <div className="hidden sm:block">
            <div className="font-display text-sm font-bold tracking-tight text-slate-950">
              {BRAND.name}
            </div>
            <div className="text-[11px] text-slate-500">{BRAND.domain}</div>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Үндсэн цэс"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href.split('?')[0] && !link.href.includes('?');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-700 lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-sky-600" />
            <span>{BRAND.phone}</span>
          </a>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-600"
            aria-label="Сагс нээх"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Сагс</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-400 px-1 text-[11px] font-extrabold text-slate-950">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
