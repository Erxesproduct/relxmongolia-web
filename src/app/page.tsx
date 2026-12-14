import Link from 'next/link';
import { ArrowRight, QrCode, Receipt, ShieldCheck, Truck } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS } from '@/data/catalog';

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const categoryCards = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-950 text-white shadow-xl">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-[11px] font-bold text-sky-300">
              <span>RELX & WAKA · Албан ёсны дэлгүүр</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {BRAND.name} — Орчин үеийн{' '}
              <span className="text-sky-400">RELX & WAKA</span> цуврал
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Vibe Device, Essential, Pocket 10000, MagicGo 6000, WAKA Smash 2.0 болон
              под сонголтуудыг албан ёсны баталгаа, QPay төлбөр, eBarimt цахим баримттайгаар
              захиалаарай.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-xs font-bold text-slate-950 transition-colors hover:bg-sky-400"
              >
                <span>Бүх бүтээгдэхүүн үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products?category=relx-pods"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-xs font-bold text-white transition-colors hover:border-sky-400"
              >
                <span>RELX & VIBE под</span>
              </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-slate-800 pt-5 text-center sm:text-left">
              <div>
                <div className="font-display text-lg font-bold text-white">17+</div>
                <div className="text-[11px] text-slate-400">Албан ёсны загвар</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-sky-400">6,000₮</div>
                <div className="text-[11px] text-slate-400">УБ 6 дүүрэгт хүргэлт</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-white">QPay</div>
                <div className="text-[11px] text-slate-400">Шуурхай + eBarimt</div>
              </div>
            </div>
          </div>

          <div className="relative h-72 sm:h-80 lg:col-span-6 lg:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.heroBannerUrl}
              alt="RelxMongolia Vibe banner"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-slate-950 lg:via-slate-950/20 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-950">Албан ёсны баталгаа</h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              RELX, WAKA, Zimo, WAKUP баталгаат бүтээгдэхүүн
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <QrCode className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-950">QPay шуурхай төлбөр</h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Монголын бүх банкны апп-аар QR уншуулан төлнө
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <Receipt className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-950">eBarimt цахим баримт</h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Хувь хүн болон байгууллагын НӨАТ-ын баримттай
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
            <Truck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-950">24–48 цагт хүргэлт</h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              УБ 6 дүүрэгт ажлын өдрүүдэд 6,000₮ (доод дүн 30,000₮)
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Ангиллаар сонгох
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Төхөөрөмж, под, WAKA цуврал болон бусад бүтээгдэхүүн
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-sky-700 hover:text-sky-900"
          >
            Бүгдийг үзэх →
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
            >
              {cat.imageUrl && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain p-1.5 transition-transform group-hover:scale-105"
                />
              )}
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">
                  {cat.badgeLabel}
                </span>
                <h3 className="font-display text-sm font-bold text-slate-950">
                  {cat.shortName}
                </h3>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Онцлох бүтээгдэхүүнүүд
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Хамгийн эрэлттэй RELX болон WAKA загварууд
            </p>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold text-sky-700 hover:text-sky-900"
          >
            Бүх 17 бүтээгдэхүүн →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banners */}
      <section className="grid gap-5 md:grid-cols-2">
        <Link
          href="/products?category=relx-devices"
          className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.secondaryBannerUrl}
            alt="RELX Pocket 10000"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-6 text-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
              RELX Pocket 10000
            </span>
            <h3 className="mt-1 font-display text-xl font-bold">
              Зөөлөн амт · 10,000 соролт
            </h3>
          </div>
        </Link>

        <Link
          href="/products?category=waka"
          className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.wakaBannerUrl}
            alt="WAKA цуврал"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-6 text-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
              WAKA Official
            </span>
            <h3 className="mt-1 font-display text-xl font-bold">
              Smash 2.0, MB6000 & SoPro цуврал
            </h3>
          </div>
        </Link>
      </section>
    </div>
  );
}
