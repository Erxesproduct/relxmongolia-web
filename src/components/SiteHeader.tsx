'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Flame,
  Home,
  Package,
  Percent,
  ShoppingBag,
  Sparkles,
  Wind,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр', icon: Home },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

const PRODUCT_SHORTCUTS = [
  { href: '/products?category=relx-devices', label: 'RELX Төхөөрөмж', icon: Sparkles },
  { href: '/products?category=relx-pods', label: 'RELX Под', icon: Wind },
  { href: '/products?category=waka', label: 'WAKA', icon: Flame },
  { href: '/products?category=pouch-mask', label: 'Pouch & Маск', icon: Package },
  { href: '/products?discounted=true', label: 'Хямдрал', icon: Percent, highlight: true },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-7 w-auto rounded-md object-contain"
          />
          <div className="flex items-center gap-1.5">
            <span className="font-display text-sm font-bold tracking-tight text-slate-950">
              {BRAND.name}
            </span>
            <span className="rounded bg-slate-950 px-1.5 py-0.5 text-[10px] font-bold text-sky-400">
              18+
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Үндсэн цэс"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-slate-950 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5" />}
                <span>{link.label}</span>
              </Link>
            );
          })}

          <span className="mx-1.5 h-4 w-px bg-slate-200" aria-hidden="true" />

          {PRODUCT_SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  shortcut.highlight
                    ? 'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-400 hover:bg-rose-100'
                    : 'border-sky-200/70 bg-sky-50/70 text-slate-800 hover:border-sky-400 hover:bg-sky-100 hover:text-sky-950'
                }`}
              >
                <Icon
                  className={`h-3 w-3 ${
                    shortcut.highlight ? 'text-rose-600' : 'text-sky-600'
                  }`}
                />
                <span>{shortcut.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={openCart}
          className="relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-sky-600"
          aria-label="Сагс нээх"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-sky-400" />
          <span>Сагс</span>
          {totalItems > 0 && (
            <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-sky-400 px-1 text-[10px] font-extrabold text-slate-950">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Compact tablet/mobile nav + product shortcuts */}
      <nav
        className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-1.5 xl:hidden"
        aria-label="Түргэн цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                active ? 'bg-slate-950 text-white' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="mx-1 h-3.5 w-px shrink-0 bg-slate-200" aria-hidden="true" />
        {PRODUCT_SHORTCUTS.map((shortcut) => {
          const Icon = shortcut.icon;
          return (
            <Link
              key={shortcut.href}
              href={shortcut.href}
              className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                shortcut.highlight
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-sky-50 text-slate-800'
              }`}
            >
              <Icon
                className={`h-3 w-3 ${
                  shortcut.highlight ? 'text-rose-600' : 'text-sky-600'
                }`}
              />
              <span>{shortcut.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
