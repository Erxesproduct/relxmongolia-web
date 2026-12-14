'use client';

import { Eye, Plus } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getDiscountPercent, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setSelectedProduct } = useStore();
  const discount = getDiscountPercent(product);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md">
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative flex aspect-square cursor-pointer items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/60 p-4"
      >
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-slate-950/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
            {product.badge}
          </span>
          {discount && (
            <span className="rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedProduct(product);
          }}
          className="absolute bottom-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 opacity-0 shadow-sm backdrop-blur transition-opacity group-hover:opacity-100 hover:bg-slate-950 hover:text-white"
          aria-label="Дэлгэрэнгүй харах"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-sky-700">
          <span>{product.brand}</span>
          <span className="text-slate-400">{product.sku}</span>
        </div>

        <h3
          onClick={() => setSelectedProduct(product)}
          className="mt-1 line-clamp-2 cursor-pointer font-display text-sm font-bold text-slate-950 transition-colors hover:text-sky-700"
        >
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div>
            <div className="font-display text-base font-extrabold text-slate-950">
              {formatMNT(product.priceMnt)}
            </div>
            {product.originalPriceMnt && (
              <div className="text-[11px] text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-600"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
