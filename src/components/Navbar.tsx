"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

const navLinks = [
  { href: "/read", key: "nav.read" },
  { href: "/daily", key: "nav.daily" },
  { href: "/ebook", key: "nav.ebook" },
  { href: "/about", key: "nav.about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { locale, toggleLocale } = useLanguage();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "rgba(var(--color-parchment-rgb, 245, 240, 230), 0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: "1px solid var(--color-divider)",
        }}
      >
        <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span
              className="text-3xl leading-none transition-colors duration-200"
              style={{
                fontFamily: "'Noto Serif SC', serif",
                color: "var(--color-ink)",
              }}
            >
              道
            </span>
            <span
              className="text-lg tracking-wide hidden sm:inline transition-colors duration-200"
              style={{
                fontFamily: "'EB Garamond', serif",
                color: "var(--color-ink)",
              }}
            >
              TaoTeChing
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide transition-colors duration-200 hover:opacity-70"
                style={{
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                  color: "var(--color-ink-light)",
                }}
              >
                {t(link.key, locale)}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <Link
              href="/search"
              className="p-2 rounded-full transition-colors duration-200 hover:opacity-70"
              aria-label="Search"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-ink-light)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </Link>

            {/* Language toggle */}
            <button
              onClick={toggleLocale}
              className="p-2 rounded-full transition-colors duration-200 hover:opacity-70"
              aria-label="Toggle language"
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "var(--color-ink-light)",
                border: "1px solid var(--color-divider)",
                borderRadius: "4px",
                padding: "0.2rem 0.5rem",
                lineHeight: 1.4,
              }}
            >
              {locale === "cn" ? "EN" : "中"}
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full transition-colors duration-200 hover:opacity-70"
              aria-label="Toggle theme"
            >
              {mounted && theme === "dark" ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-ink-light)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-ink-light)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-full md:hidden transition-colors duration-200 hover:opacity-70"
              aria-label="Toggle menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-ink-light)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center transition-all duration-300"
        style={{
          backgroundColor: "var(--color-parchment)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "auto" : "none",
          transform: mobileOpen ? "translateY(0)" : "translateY(-12px)",
        }}
      >
        <nav className="flex flex-col items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl tracking-widest transition-colors duration-200 hover:opacity-70"
              style={{
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                color: "var(--color-ink)",
              }}
            >
              {t(link.key, locale)}
            </Link>
          ))}
          <Link
            href="/search"
            onClick={() => setMobileOpen(false)}
            className="text-lg tracking-widest transition-colors duration-200 hover:opacity-70"
            style={{
              fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              color: "var(--color-ink-lighter)",
            }}
          >
            {t("nav.search", locale)}
          </Link>
        </nav>
      </div>
    </>
  );
}
