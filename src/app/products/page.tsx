'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCat = (searchParams.get('category') as CategoryId) || 'all';
  const validInitialCat = CATEGORIES.some((c) => c.id === initialCat)
    ? initialCat
    : 'all';

  const [categoryId, setCategoryId] = useState<CategoryId>(validInitialCat);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured',
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (categoryId !== 'all' && p.categoryId !== categoryId) return false;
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
  }, [categoryId, query, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-950">
            Бүх бүтээгдэхүүн
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Нийт {filtered.length} бүтээгдэхүүн · Албан ёсны RELX, WAKA, Zimo, WAKUP
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Нэр, брэнд, SKU хайх..."
              className="w-56 rounded-xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-xs outline-none focus:border-sky-500"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            aria-label="Эрэмбэлэх"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-sky-500"
          >
            <option value="featured">Онцлох дарааллаар</option>
            <option value="price-asc">Үнэ: Багаас их рүү</option>
            <option value="price-desc">Үнэ: Ихээс бага руу</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = categoryId === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryId(cat.id)}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                active
                  ? 'bg-slate-950 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-slate-950'
              }`}
            >
              {cat.shortName}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-bold text-slate-950">
            Хайлтад тохирох бүтээгдэхүүн олдсонгүй
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryId('all');
              setQuery('');
            }}
            className="mt-4 cursor-pointer rounded-xl bg-slate-950 px-4 py-2 text-xs font-bold text-white hover:bg-sky-600"
          >
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
        <div className="mx-auto max-w-6xl px-4 py-12 text-xs text-slate-500">
          Ачаалж байна...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
