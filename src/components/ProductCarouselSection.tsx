'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Percent, Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/data/catalog';

interface ProductCarouselSectionProps {
  title: string;
  subtitle?: string;
  badgeText?: string;
  viewAllHref: string;
  viewAllLabel: string;
  products: Product[];
  variant: 'featured' | 'discounted';
}

export function ProductCarouselSection({
  title,
  subtitle,
  badgeText,
  viewAllHref,
  viewAllLabel,
  products,
  variant,
}: ProductCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.75, 320);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const isDiscounted = variant === 'discounted';

  return (
    <section
      className={`relative overflow-hidden rounded-3xl border p-5 shadow-sm sm:p-7 ${
        isDiscounted
          ? 'border-rose-200/80 bg-gradient-to-br from-rose-50 via-white to-amber-50/90'
          : 'border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-indigo-50/90'
      }`}
    >
      {/* Decorative ambient glows */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className={`absolute -left-16 -top-16 h-64 w-64 rounded-full blur-3xl ${
            isDiscounted ? 'bg-rose-300/35' : 'bg-sky-300/35'
          }`}
        />
        <div
          className={`absolute -bottom-20 -right-12 h-72 w-72 rounded-full blur-3xl ${
            isDiscounted ? 'bg-amber-300/30' : 'bg-indigo-300/30'
          }`}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: isDiscounted
              ? 'radial-gradient(rgba(225, 29, 72, 0.14) 1px, transparent 1px)'
              : 'radial-gradient(rgba(2, 132, 199, 0.14) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      {/* Section header */}
      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          {badgeText && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-bold ${
                isDiscounted
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-sky-600 text-white shadow-xs'
              }`}
            >
              {isDiscounted ? (
                <Percent className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-950">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
          )}
        </div>

        <Link
          href={viewAllHref}
          className={`rounded-xl border bg-white/90 px-3.5 py-2 text-xs font-bold shadow-xs backdrop-blur transition-colors ${
            isDiscounted
              ? 'border-rose-200 text-rose-700 hover:border-rose-400 hover:bg-rose-600 hover:text-white'
              : 'border-sky-200 text-sky-700 hover:border-sky-400 hover:bg-sky-600 hover:text-white'
          }`}
        >
          {viewAllLabel}
        </Link>
      </div>

      {/* 1-row carousel with arrows on 2 sides */}
      <div className="relative z-10 mt-6">
        <button
          type="button"
          onClick={() => scrollByDirection('left')}
          aria-label="Өмнөх бүтээгдэхүүн"
          className={`absolute -left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white/95 text-slate-900 shadow-lg backdrop-blur transition-all hover:scale-105 sm:-left-3 ${
            isDiscounted
              ? 'border-rose-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white'
              : 'border-sky-200 hover:border-sky-600 hover:bg-sky-600 hover:text-white'
          }`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 py-1"
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[270px] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollByDirection('right')}
          aria-label="Дараагийн бүтээгдэхүүн"
          className={`absolute -right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border bg-white/95 text-slate-900 shadow-lg backdrop-blur transition-all hover:scale-105 sm:-right-3 ${
            isDiscounted
              ? 'border-rose-200 hover:border-rose-600 hover:bg-rose-600 hover:text-white'
              : 'border-sky-200 hover:border-sky-600 hover:bg-sky-600 hover:text-white'
          }`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
