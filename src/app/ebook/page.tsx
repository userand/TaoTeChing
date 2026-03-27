"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

const bookKeys = [
  {
    titleKey: "ebook.minimalist.title",
    descKey: "ebook.minimalist.desc",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    titleKey: "ebook.bilingual.title",
    descKey: "ebook.bilingual.desc",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="12" y1="6" x2="12" y2="14" />
      </svg>
    ),
  },
  {
    titleKey: "ebook.annotated.title",
    descKey: "ebook.annotated.desc",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="8" y1="7" x2="16" y2="7" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
  },
  {
    titleKey: "ebook.epub.title",
    descKey: "ebook.epub.desc",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
        <line x1="12" y1="18" x2="12" y2="18.01" />
      </svg>
    ),
  },
];

export default function EbookPage() {
  const { locale } = useLanguage();

  return (
    <main
      style={{ maxWidth: "56rem", marginInline: "auto", padding: "3rem 1.5rem" }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "clamp(2rem, 5vw, 2.5rem)",
            color: "var(--color-ink)",
            marginBottom: "0.5rem",
          }}
        >
          {t("ebook.title", locale)}
        </h1>
        <p
          style={{
            fontStyle: "italic",
            color: "var(--color-ink-light)",
            fontSize: "1.125rem",
            marginBottom: "1.5rem",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
          }}
        >
          {t("ebook.subtitle", locale)}
        </p>
        <p
          style={{
            color: "var(--color-ink-light)",
            maxWidth: "36rem",
            marginInline: "auto",
            lineHeight: 1.8,
            fontSize: "0.95rem",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
          }}
        >
          {t("ebook.description", locale)}
        </p>
      </header>

      <div className="dao-divider" />

      {/* Ebook Grid */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(22rem, 1fr))",
          gap: "1.5rem",
          marginTop: "2.5rem",
        }}
      >
        {bookKeys.map((book) => (
          <div
            key={book.titleKey}
            className="chapter-card"
            style={{
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Coming Soon Badge */}
            <span
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                fontSize: "0.65rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-accent)",
                border: "1px solid var(--color-accent-light)",
                padding: "0.2rem 0.6rem",
                borderRadius: "2px",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t("ebook.comingSoon", locale)}
            </span>

            {/* Icon */}
            <div
              style={{
                color: "var(--color-ink-lighter)",
                marginBottom: "1.25rem",
              }}
            >
              {book.icon}
            </div>

            {/* Title */}
            <h2
              className={locale === "cn" ? "cn-text" : "en-text"}
              style={{
                fontSize: "1.25rem",
                color: "var(--color-ink)",
                marginBottom: "0.25rem",
              }}
            >
              {t(book.titleKey, locale)}
            </h2>

            {/* Description */}
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--color-ink-light)",
                lineHeight: 1.7,
                marginTop: "1rem",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t(book.descKey, locale)}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}
