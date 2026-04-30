import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, type Locale, defaultLocale, isRTL } from "@/lib/i18n";
import { products, getProductBySlug } from "@/lib/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ImageGallery from "@/components/ImageGallery";
import InquiryForm from "@/components/InquiryForm";
import VideoPlayer from "@/components/VideoPlayer";

interface ProductPageProps {
  params: { slug: string };
  searchParams: { lang?: string };
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params, searchParams }: ProductPageProps): Promise<Metadata> {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  const locale: Locale = (searchParams.lang as Locale) || defaultLocale;
  const t = getTranslations(locale);
  return {
    title: `${product.name} — ${t.meta.siteName}`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0], width: 800, height: 600 }],
      siteName: t.meta.siteName,
    },
    keywords: product.tags,
  };
}

export default function ProductPage({ params, searchParams }: ProductPageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const locale: Locale = (searchParams.lang as Locale) || defaultLocale;
  const t   = getTranslations(locale);
  const dir = isRTL(locale) ? "rtl" : "ltr";

  return (
    <div dir={dir} lang={locale} className="bg-page-bg min-h-screen">
      <Suspense>
        <Navbar t={t} locale={locale} />
      </Suspense>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-text-muted mb-8">
          <a href={`/?lang=${locale}`} className="hover:text-primary transition-colors">{t.nav.home}</a>
          <span className="text-border">/</span>
          <a href={`/?lang=${locale}#products`} className="hover:text-primary transition-colors">{t.nav.products}</a>
          <span className="text-border">/</span>
          <span className="text-text-base font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* ── Top grid: gallery + info ─────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <ImageGallery images={product.images} productName={product.name} />

          <div className="flex flex-col gap-6">
            {/* Category + title */}
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/8 px-3 py-1.5 rounded-full mb-3">
                {product.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold text-text-base leading-tight mb-3">
                {product.name}
              </h1>
              <p className="text-text-muted leading-relaxed text-sm">{product.introduction}</p>
            </div>

            {/* Price + stock card */}
            <div className="card p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-text-muted font-medium uppercase tracking-wide mb-2">{t.product.availability}</p>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${
                  product.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                }`}>
                  <span className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
                  {product.inStock ? t.products.inStock : t.products.outOfStock}
                </span>
                {product.inStock && product.stockCount > 0 && (
                  <p className="text-xs text-text-muted mt-1.5">{product.stockCount} {t.product.stockCount}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs text-text-muted mb-0.5">{t.products.from}</p>
                <p className="text-3xl font-extrabold text-primary leading-none">
                  ${product.price}
                  <span className="text-sm font-normal text-text-muted ml-1">{product.currency}</span>
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span key={tag} className="text-xs bg-surface border border-border text-text-muted px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Quick inquiry CTA */}
            <a
              href="#inquiry"
              className="btn-primary text-center py-3.5 text-sm"
            >
              {t.product.inquire} →
            </a>
          </div>
        </div>

        {/* ── Specifications ───────────────────────────────────── */}
        <section className="mb-16">
          <h2 className="section-heading mb-8">{t.product.specifications}</h2>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <tbody>
                {Object.entries(product.specifications).map(([key, value], i) => (
                  <tr key={key} className={`border-b border-border last:border-0 ${i % 2 === 0 ? "bg-page-bg/60" : "bg-surface"}`}>
                    <td className="px-5 py-3.5 font-semibold text-text-base w-2/5 text-xs uppercase tracking-wide">{key}</td>
                    <td className="px-5 py-3.5 text-text-muted">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {product.specSheetImage && (
            <div className="mt-6">
              <a href={product.specSheetImage} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
                📄 {t.product.specSheet}
              </a>
              <div className="mt-3 relative w-full max-w-lg h-64 rounded-card overflow-hidden border border-border">
                <Image src={product.specSheetImage} alt={`${product.name} spec sheet`} fill className="object-contain" />
              </div>
            </div>
          )}
        </section>

        {/* ── YouTube tutorial ─────────────────────────────────── */}
        {product.videoSrc && (
          <section className="mb-16">
            <h2 className="section-heading mb-8">{t.product.tutorial}</h2>
            <VideoPlayer src={product.videoSrc!} title={`${product.name} tutorial`} />
          </section>
        )}

        {/* ── Inquiry form ─────────────────────────────────────── */}
        <section id="inquiry" className="mb-16">
          <div className="card p-6 md:p-8 max-w-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center text-lg flex-shrink-0">
                ✉️
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-text-base">{t.inquiry.title}</h2>
                <p className="text-text-muted text-sm mt-0.5">
                  {t.product.inquire}:{" "}
                  <span className="font-semibold text-primary">{product.name}</span>
                </p>
              </div>
            </div>
            <InquiryForm productName={product.name} productSlug={product.slug} t={t} />
          </div>
        </section>
      </main>

      <Footer t={t} locale={locale} />
    </div>
  );
}
