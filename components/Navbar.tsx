"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n";
import type { Translations } from "@/lib/i18n";
import { useState, useEffect } from "react";

interface NavbarProps {
  t: Translations;
  locale: Locale;
}

const NAV_LINKS = (t: Translations) => [
  { label: t.nav.home,     href: "/" },
  { label: t.nav.products, href: "/#products" },
  { label: t.nav.contact,  href: "/#contact" },
];

export default function Navbar({ t, locale }: NavbarProps) {
  const pathname     = usePathname();
  const router       = useRouter();
  const searchParams = useSearchParams();
  const [open,      setOpen]      = useState(false);
  const [scrolled,  setScrolled]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  function switchLocale(l: Locale) {
    const p = new URLSearchParams(searchParams.toString());
    p.set("lang", l);
    router.push(`${pathname}?${p.toString()}`);
  }

  const links = NAV_LINKS(t);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-primary/95 backdrop-blur-md shadow-nav"
            : "bg-primary"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* ── Logo ─────────────────────────────────────────── */}
            <Link href={`/?lang=${locale}`} className="flex items-center gap-2.5 group">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent text-primary font-extrabold text-sm select-none">
                ST
              </span>
              <span className="font-extrabold text-white text-lg tracking-tight leading-none">
                Samoon
                <span className="font-light text-white/60 ml-1">Technology</span>
              </span>
            </Link>

            {/* ── Desktop nav ──────────────────────────────────── */}
            <nav className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={`${link.href}${link.href === "/" ? `?lang=${locale}` : `?lang=${locale}`}`}
                  className="relative px-4 py-2 text-sm font-medium text-white/75 hover:text-white rounded-lg hover:bg-white/8 transition-all duration-150 group"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent rounded-full group-hover:w-4 transition-all duration-200" />
                </Link>
              ))}
            </nav>

            {/* ── Right side: lang + CTA ───────────────────────── */}
            <div className="hidden md:flex items-center gap-3">
              {/* Language switcher */}
              <div className="flex items-center gap-0.5 bg-white/8 border border-white/12 rounded-full p-1">
                {locales.map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLocale(l)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 ${
                      locale === l
                        ? "bg-accent text-white shadow-sm"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    {localeNames[l]}
                  </button>
                ))}
              </div>

              {/* CTA button */}
              <Link
                href={`/#contact?lang=${locale}`}
                className="btn-accent text-sm px-5 py-2.5 rounded-full"
              >
                {t.hero.ctaSecondary}
              </Link>
            </div>

            {/* ── Mobile hamburger ─────────────────────────────── */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-white/10 transition-colors gap-1.5"
            >
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* ── Mobile drawer ────────────────────────────────────── */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-white/10 px-4 py-4 flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={`${link.href}?lang=${locale}`}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/8 rounded-xl transition-all"
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile lang switcher */}
            <div className="flex gap-2 mt-3 pt-3 border-t border-white/10">
              {locales.map((l) => (
                <button
                  key={l}
                  onClick={() => { switchLocale(l); setOpen(false); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
                    locale === l
                      ? "bg-accent text-white"
                      : "bg-white/8 text-white/60 hover:text-white border border-white/12"
                  }`}
                >
                  {localeNames[l]}
                </button>
              ))}
            </div>

            <Link
              href={`/#contact?lang=${locale}`}
              onClick={() => setOpen(false)}
              className="mt-2 btn-accent text-sm text-center rounded-xl py-3"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
