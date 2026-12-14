'use client';

import { useState } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import type { Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!product) return null;

  const images =
    product.galleryUrls.length > 0 ? product.galleryUrls : [product.imageUrl];
  const currentUrl = images[activeImage] ?? product.imageUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm hover:bg-slate-950 hover:text-white"
          aria-label="Хаах"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-col bg-slate-50 p-6">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentUrl}
              alt={product.name}
              className="h-full w-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {images.map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-white p-1 transition-all ${
                    idx === activeImage
                      ? 'border-sky-600 ring-2 ring-sky-200'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${product.name} ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-slate-950 px-2.5 py-0.5 text-[11px] font-bold text-white">
              {product.badge}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              SKU: {product.sku}
            </span>
          </div>

          <h2 className="mt-3 font-display text-xl font-bold text-slate-950">
            {product.name}
          </h2>

          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-extrabold text-sky-700">
              {formatMNT(product.priceMnt)}
            </span>
            {product.originalPriceMnt && (
              <span className="text-sm text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </span>
            )}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {product.shortDescription}
          </p>

          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-2 text-xs text-slate-700"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-sky-600"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Сагсанд нэмэх · {formatMNT(product.priceMnt)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
