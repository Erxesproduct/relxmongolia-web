'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Percent, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import {
  CATEGORIES,
  getDiscountPercent,
  PRODUCTS,
  type CategoryId,
} from '@/data/catalog';

function ProductsContent() {
  const searchParams = useSearchParams();
  const paramCat = (searchParams.get('category') as CategoryId) || 'all';
  const paramDiscounted = searchParams.get('discounted') === 'true';
  const validParamCat = CATEGORIES.some((c) => c.id === paramCat)
    ? paramCat
    : 'all';

  const [categoryId, setCategoryId] = useState<CategoryId>(validParamCat);
  const [onlyDiscounted, setOnlyDiscounted] = useState(paramDiscounted);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured',
  );

  useEffect(() => {
    setCategoryId(validParamCat);
    setOnlyDiscounted(paramDiscounted);
  }, [validParamCat, paramDiscounted]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      'relx-devices': 0,
      'relx-pods': 0,
      waka: 0,
      'pouch-mask': 0,
    };
    for (const p of PRODUCTS) {
      counts[p.categoryId] += 1;
    }
    return counts;
  }, []);

  const discountedCount = useMemo(
    () => PRODUCTS.filter((p) => getDiscountPercent(p) !== null).length,
    [],
  );

  const activeCategory =
    CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (categoryId !== 'all' && p.categoryId !== categoryId) return false;
      if (onlyDiscounted && getDiscountPercent(p) === null) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.series.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [categoryId, onlyDiscounted, query, sortBy]);

  const hasActiveFilters =
    categoryId !== 'all' || onlyDiscounted || query.trim().length > 0;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
      {/* Full-width structured header & filter bar filling free space */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                {activeCategory.id === 'all'
                  ? 'Бүх бүтээгдэхүүн'
                  : activeCategory.name}
              </h1>
              <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-700">
                {filtered.length} бүтээгдэхүүн
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {activeCategory.description} · Албан ёсны RELX, WAKA, Zimo, WAKUP
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-12 lg:col-span-7">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Нэр, брэнд, SKU хайх..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-3 text-xs outline-none transition-colors focus:border-sky-500 focus:bg-white"
              />
            </div>

            <div className="relative sm:col-span-3">
              <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'featured' | 'price-asc' | 'price-desc',
                  )
                }
                aria-label="Эрэмбэлэх"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-9 pr-3 text-xs font-semibold text-slate-700 outline-none transition-colors focus:border-sky-500 focus:bg-white"
              >
                <option value="featured">Онцлох дарааллаар</option>
                <option value="price-asc">Үнэ: Багаас их рүү</option>
                <option value="price-desc">Үнэ: Ихээс бага руу</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setOnlyDiscounted((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors sm:col-span-3 ${
                onlyDiscounted
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-rose-200 bg-rose-50/80 text-rose-700 hover:border-rose-400 hover:bg-rose-100'
              }`}
            >
              <Percent className="h-3.5 w-3.5" />
              <span>Хямдрал ({discountedCount})</span>
            </button>
          </div>
        </div>

        {/* Full-width category tabs grid filling horizontal space */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryId(cat.id)}
                className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition-all ${
                  active
                    ? 'border-slate-950 bg-slate-950 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-sky-400 hover:bg-sky-50/50 hover:text-slate-950'
                }`}
              >
                <span className="truncate">{cat.shortName}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? 'bg-sky-400 text-slate-950'
                      : 'bg-white text-slate-500'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
            <span>
              Идэвхтэй шүүлтүүрээр <strong>{filtered.length}</strong> бүтээгдэхүүн харагдаж байна
            </span>
            <button
              type="button"
              onClick={() => {
                setCategoryId('all');
                setOnlyDiscounted(false);
                setQuery('');
              }}
              className="inline-flex cursor-pointer items-center gap-1 font-semibold text-sky-700 hover:text-sky-950"
            >
              <X className="h-3 w-3" />
              <span>Шүүлтүүр цэвэрлэх</span>
            </button>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-bold text-slate-950">
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryId('all');
              setOnlyDiscounted(false);
              setQuery('');
            }}
            className="mt-4 cursor-pointer rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-sky-600"
          >
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-xs text-slate-500 sm:px-6 lg:px-10">
          Ачаалж байна...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
