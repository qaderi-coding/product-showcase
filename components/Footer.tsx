import Link from "next/link";
import type { Translations } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export default function Footer({ t, locale }: { t: Translations; locale: Locale }) {
  return (
    <footer className="bg-primary-dark text-white mt-24">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand col */}
          <div className="md:col-span-4">
            <Link href={`/?lang=${locale}`} className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent text-primary font-extrabold text-sm">
                ST
              </span>
              <span className="font-extrabold text-white text-lg tracking-tight">
                Samoon <span className="font-light text-white/50">Technology</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">{t.footer.tagline}</p>

            {/* Social / contact pills */}
            <div className="flex flex-wrap gap-2 mt-5">
              <a
                href={`mailto:${t.footer.email}`}
                className="flex items-center gap-1.5 bg-white/6 hover:bg-white/12 border border-white/10 text-white/70 hover:text-white text-xs px-3 py-1.5 rounded-full transition-all"
              >
                ✉ {t.footer.email}
              </a>
              <a
                href={`tel:${t.footer.phone}`}
                className="flex items-center gap-1.5 bg-white/6 hover:bg-white/12 border border-white/10 text-white/70 hover:text-white text-xs px-3 py-1.5 rounded-full transition-all"
              >
                📞 {t.footer.phone}
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 md:col-start-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Navigation</h4>
            <ul className="space-y-2.5">
              {[
                { label: t.nav.home,     href: `/?lang=${locale}` },
                { label: t.nav.products, href: `/?lang=${locale}#products` },
                { label: t.nav.contact,  href: `/?lang=${locale}#contact` },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/55 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Why Samoon */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Why Samoon</h4>
            <ul className="space-y-2.5">
              {[
                t.trust.localStock,
                t.trust.noMoq,
                t.trust.fastDelivery,
                t.trust.warranty,
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white/55">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <span>© {new Date().getFullYear()} Samoon Technology. {t.footer.rights}</span>
          <span>{t.footer.address}</span>
        </div>
      </div>
    </footer>
  );
}
