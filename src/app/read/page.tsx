"use client";

import { chapters } from "@/data/chapters";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

export default function ReadPage() {
  const { locale } = useLanguage();

  return (
    <main
      style={{ maxWidth: "72rem", marginInline: "auto", padding: "3rem 1.5rem" }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{ fontSize: "clamp(2.25rem, 5vw, 3rem)", marginBottom: "0.5rem" }}
        >
          {t("read.title", locale)}
        </h1>
        <p
          style={{
            fontStyle: "italic",
            color: "var(--color-ink-light)",
            marginBottom: "1.5rem",
            fontSize: "1.125rem",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
          }}
        >
          {t("read.subtitle", locale)}
        </p>
        <p
          style={{
            color: "var(--color-ink-light)",
            maxWidth: "40rem",
            marginInline: "auto",
            lineHeight: 1.8,
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
          }}
        >
          {t("read.description", locale)}
        </p>
        <div className="dao-divider" style={{ marginTop: "2rem" }} />
      </header>

      {/* Chapter Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(1, 1fr)",
          gap: "1rem",
        }}
        className="chapter-grid"
      >
        {chapters.map((chapter, index) => (
          <Link
            key={chapter.chapter}
            href={`/read/${chapter.chapter}`}
            className="chapter-card animate-fade-in"
            style={{
              display: "block",
              borderRadius: "0.5rem",
              padding: "1.25rem",
              backgroundColor: "var(--color-card)",
              textDecoration: "none",
              color: "inherit",
              animationDelay: `${Math.min(index * 0.02, 0.5)}s`,
              animationFillMode: "both",
            }}
          >
            <p
              className="en-text"
              style={{
                color: "var(--color-ink-lighter)",
                fontSize: "0.75rem",
                marginBottom: "0.25rem",
              }}
            >
              {locale === "cn" ? `第 ${chapter.chapter} 章` : `Chapter ${chapter.chapter}`}
            </p>
            <p
              className="cn-text"
              style={{
                fontSize: "1.125rem",
                fontWeight: 600,
                marginBottom: "0.5rem",
              }}
            >
              {chapter.title}
            </p>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--color-ink-light)",
                lineHeight: 1.6,
              }}
            >
              {chapter.content_cn.slice(0, 40)}...
            </p>
          </Link>
        ))}
      </div>

      {/* Responsive grid via inline style tag */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @media (min-width: 640px) {
              .chapter-grid { grid-template-columns: repeat(2, 1fr) !important; }
            }
            @media (min-width: 1024px) {
              .chapter-grid { grid-template-columns: repeat(3, 1fr) !important; }
            }
          `,
        }}
      />
    </main>
  );
}
