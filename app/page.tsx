import { Suspense } from "react";
import type { Metadata } from "next";
import { getTranslations, type Locale, defaultLocale, isRTL } from "@/lib/i18n";
import { products } from "@/lib/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

interface HomePageProps {
  searchParams: { lang?: string };
}

export async function generateMetadata({ searchParams }: HomePageProps): Promise<Metadata> {
  const locale = (searchParams.lang as Locale) || defaultLocale;
  const t = getTranslations(locale);
  return {
    title: `${t.meta.siteName} — B2B Tech Products`,
    description: t.meta.siteDescription,
  };
}

const TRUST_ITEMS = (t: ReturnType<typeof getTranslations>) => [
  { icon: "🏭", title: t.trust.localStock,    desc: t.trust.localStockDesc },
  { icon: "📦", title: t.trust.noMoq,         desc: t.trust.noMoqDesc },
  { icon: "🚚", title: t.trust.fastDelivery,  desc: t.trust.fastDeliveryDesc },
  { icon: "🛡️", title: t.trust.warranty,      desc: t.trust.warrantyDesc },
];

export default function HomePage({ searchParams }: HomePageProps) {
  const locale: Locale = (searchParams.lang as Locale) || defaultLocale;
  const t   = getTranslations(locale);
  const dir = isRTL(locale) ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={locale} className="bg-page-bg min-h-screen">
      <Suspense>
        <Navbar t={t} locale={locale} />
      </Suspense>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative bg-hero-gradient text-white overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-white/4 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] rounded-full bg-accent/8 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-center">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {t.hero.badge}
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6 whitespace-pre-line">
            {t.hero.title}
          </h1>

          <p className="text-white/65 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#products" className="btn-accent px-8 py-3.5 rounded-full text-base">
              {t.hero.cta}
            </a>
            <a href="#contact" className="btn-outline px-8 py-3.5 rounded-full text-base">
              {t.hero.ctaSecondary}
            </a>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap justify-center gap-8 mt-14 pt-10 border-t border-white/10">
            {[
              { value: "500+", label: "Products Delivered" },
              { value: "No MOQ", label: "Minimum Order" },
              { value: "24h", label: "Dispatch Time" },
              { value: "12mo", label: "Warranty" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-extrabold text-accent">{s.value}</div>
                <div className="text-xs text-white/50 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust strip ───────────────────────────────────────── */}
      <section className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_ITEMS(t).map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center text-center p-5 rounded-card hover:bg-page-bg transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/8 flex items-center justify-center text-2xl mb-3 group-hover:bg-primary/12 transition-colors">
                  {item.icon}
                </div>
                <h3 className="font-bold text-text-base text-sm mb-1">{item.title}</h3>
                <p className="text-text-muted text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products grid ─────────────────────────────────────── */}
      <section id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="section-heading mb-4">{t.products.title}</h2>
            <p className="text-text-muted mt-4">{t.products.subtitle}</p>
          </div>
          <span className="text-sm text-text-muted bg-surface border border-border px-4 py-2 rounded-full self-start sm:self-auto">
            {products.length} products
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} t={t} locale={locale} />
          ))}
        </div>
      </section>

      {/* ── Contact CTA ───────────────────────────────────────── */}
      <section id="contact" className="px-4 pb-20">
        <div className="max-w-4xl mx-auto bg-hero-gradient rounded-[2rem] p-10 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
          <div className="relative">
            <span className="inline-block bg-accent/20 border border-accent/30 text-accent text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
              B2B Sales
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to Order?</h2>
            <p className="text-white/65 text-lg mb-8 max-w-xl mx-auto">
              Contact our sales team for bulk pricing, live demos, and same-day dispatch from our Kabul warehouse.
            </p>
            <a
              href={`mailto:${t.footer.email}`}
              className="btn-accent px-10 py-4 rounded-full text-base inline-block"
            >
              {t.footer.email}
            </a>
          </div>
        </div>
      </section>

      <Footer t={t} locale={locale} />
    </div>
  );
}
