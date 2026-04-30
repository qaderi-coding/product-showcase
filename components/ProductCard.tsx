import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import type { Translations, Locale } from "@/lib/i18n";

interface ProductCardProps {
  product: Product;
  t: Translations;
  locale: Locale;
}

export default function ProductCard({ product, t, locale }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}?lang=${locale}`}
      className="group card hover:shadow-card-hover hover:-translate-y-1.5 overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 bg-page-bg overflow-hidden">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Stock badge */}
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
            product.inStock
              ? "bg-green-500/90 text-white"
              : "bg-red-500/90 text-white"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${product.inStock ? "bg-white" : "bg-white"}`} />
            {product.inStock ? t.products.inStock : t.products.outOfStock}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-primary/85 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
            {product.category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-text-base text-base leading-snug mb-1.5 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-text-muted text-sm line-clamp-2 leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        {/* Price row */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-text-muted">{t.products.from}</span>
            <span className="text-xl font-extrabold text-primary">${product.price}</span>
          </div>
          {product.inStock && product.stockCount > 0 && (
            <span className="text-xs text-text-muted bg-page-bg px-2 py-1 rounded-full">
              {product.stockCount} {t.products.unitsLeft}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="mt-3 w-full bg-primary group-hover:bg-primary-light text-white text-sm font-semibold py-2.5 rounded-btn text-center transition-colors duration-200">
          {t.products.viewDetails} →
        </div>
      </div>
    </Link>
  );
}
