"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

const featureKeys = [
  "about.feature.chapters",
  "about.feature.bilingual",
  "about.feature.pinyin",
  "about.feature.interpretation",
  "about.feature.ai",
  "about.feature.daily",
];

export default function AboutPage() {
  const { locale } = useLanguage();

  const fontFamily = locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif";

  return (
    <main
      style={{ maxWidth: "48rem", marginInline: "auto", padding: "3rem 1.5rem" }}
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
          {t("about.title", locale)}
        </h1>
        <p
          style={{
            fontStyle: "italic",
            color: "var(--color-ink-light)",
            fontSize: "1.125rem",
            fontFamily,
          }}
        >
          {t("about.subtitle", locale)}
        </p>
      </header>

      <div className="dao-divider" />

      {/* About the Tao Te Ching */}
      <section style={{ marginTop: "2.5rem", marginBottom: "2.5rem" }}>
        <h2
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "1.35rem",
            color: "var(--color-ink)",
            marginBottom: "1rem",
          }}
        >
          {t("about.taoTitle", locale)}
        </h2>
        <p
          style={{
            color: "var(--color-ink-light)",
            lineHeight: 1.9,
            fontSize: "0.95rem",
            fontFamily,
          }}
        >
          {t("about.taoContent", locale)}
        </p>
      </section>

      {/* About This Platform */}
      <section style={{ marginBottom: "2.5rem" }}>
        <h2
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "1.35rem",
            color: "var(--color-ink)",
            marginBottom: "1rem",
          }}
        >
          {t("about.platformTitle", locale)}
        </h2>
        <p
          style={{
            color: "var(--color-ink-light)",
            lineHeight: 1.9,
            fontSize: "0.95rem",
            fontFamily,
          }}
        >
          {t("about.platformContent", locale)}
        </p>
      </section>

      {/* Features */}
      <section style={{ marginBottom: "3rem" }}>
        <h2
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "1.35rem",
            color: "var(--color-ink)",
            marginBottom: "1.25rem",
          }}
        >
          {t("about.featuresTitle", locale)}
        </h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          {featureKeys.map((key) => (
            <li
              key={key}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.75rem",
                fontSize: "0.95rem",
                lineHeight: 1.6,
              }}
            >
              <span
                style={{
                  color: "var(--color-accent)",
                  flexShrink: 0,
                  fontSize: "0.6rem",
                  position: "relative",
                  top: "-1px",
                }}
              >
                &#9670;
              </span>
              <span style={{ color: "var(--color-ink)", fontFamily }}>
                {t(key, locale)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="dao-divider" />

      {/* Closing Quote */}
      <section style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
        <p
          className="cn-text"
          style={{
            fontSize: "1.5rem",
            color: "var(--color-ink)",
            marginBottom: "0.75rem",
            lineHeight: 1.8,
          }}
        >
          千里之行，始于足下
        </p>
        <p
          className="en-text"
          style={{
            fontStyle: "italic",
            fontSize: "1rem",
            color: "var(--color-ink-light)",
            marginBottom: "0.5rem",
          }}
        >
          A journey of a thousand miles begins with a single step.
        </p>
        <p
          style={{
            fontSize: "0.8rem",
            color: "var(--color-ink-lighter)",
            letterSpacing: "0.05em",
          }}
        >
          — {locale === "cn" ? "第六十四章" : "Chapter 64"}
        </p>
      </section>
    </main>
  );
}
