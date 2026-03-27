"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

export default function Footer() {
  const { locale } = useLanguage();

  const navItems = [
    { href: "/read", key: "nav.read" },
    { href: "/daily", key: "nav.daily" },
    { href: "/ebook", key: "nav.ebook" },
    { href: "/about", key: "nav.about" },
  ];

  return (
    <footer>
      <hr className="dao-divider" />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <h3
              className="text-lg mb-3"
              style={{ color: "var(--color-ink-light)" }}
            >
              <span className="cn-text">道</span>{" "}
              <span className="en-text">TaoTeChing</span>
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{
                color: "var(--color-ink-lighter)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t("footer.slogan", locale)}
            </p>
          </div>

          {/* Navigate */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{
                color: "var(--color-ink-light)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t("footer.navigate", locale)}
            </h4>
            <ul className="space-y-3">
              {navItems.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:opacity-80"
                    style={{
                      color: "var(--color-ink-lighter)",
                      fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                    }}
                  >
                    {t(key, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{
                color: "var(--color-ink-light)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t("footer.connect", locale)}
            </h4>
            <ul className="space-y-3">
              {[
                { href: "https://x.com/HalfAwakeLife", target: "_blank", label: "Twitter / X" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="en-text text-sm transition-colors duration-200 hover:opacity-80"
                    style={{ color: "var(--color-ink-lighter)" }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="mt-16 pt-8 text-center text-xs"
          style={{
            borderTop: "1px solid var(--color-divider)",
            color: "var(--color-ink-lighter)",
          }}
        >
          <p style={{ fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif" }}>
            {t("footer.copyright", locale)}
          </p>
        </div>
      </div>
    </footer>
  );
}
