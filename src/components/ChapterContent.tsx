"use client";

import { useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/data/chapters";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

interface ChapterContentProps {
  chapter: Chapter;
  prevChapter: number | null;
  nextChapter: number | null;
}

const fontSizes = ["text-lg", "text-xl", "text-2xl"] as const;

// Chinese punctuation that should not get pinyin
const punctuation = new Set(",.\u3002\uFF0C\uFF1B\uFF1A\uFF1F\uFF01\u3001\u201C\u201D\u2018\u2019\uFF08\uFF09\u300A\u300B\u2014\u2026\u00B7\n ");

function renderRubyText(cnText: string, pinyinText: string) {
  // Split pinyin into syllables
  const syllables = pinyinText
    .replace(/[,;.?!""''()—…·:]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const elements: React.ReactNode[] = [];
  let pinyinIndex = 0;

  for (let i = 0; i < cnText.length; i++) {
    const char = cnText[i];
    if (punctuation.has(char)) {
      elements.push(<span key={`p-${i}`}>{char}</span>);
    } else if (pinyinIndex < syllables.length) {
      elements.push(
        <ruby key={`r-${i}`}>
          {char}
          <rp>(</rp>
          <rt>{syllables[pinyinIndex]}</rt>
          <rp>)</rp>
        </ruby>
      );
      pinyinIndex++;
    } else {
      elements.push(<span key={`c-${i}`}>{char}</span>);
    }
  }

  return elements;
}

export default function ChapterContent({
  chapter,
  prevChapter,
  nextChapter,
}: ChapterContentProps) {
  const [bilingual, setBilingual] = useState(true);
  const [showPinyin, setShowPinyin] = useState(false);
  const [fontSizeIndex, setFontSizeIndex] = useState(1);
  const { locale } = useLanguage();

  const fontSize = fontSizes[fontSizeIndex];
  const fontFamily = locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif";

  return (
    <main
      className="animate-fade-in"
      style={{ maxWidth: "48rem", marginInline: "auto", padding: "3rem 1.5rem" }}
    >
      {/* Chapter Header */}
      <header style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1
          className="cn-text"
          style={{
            fontSize: "clamp(1.875rem, 4vw, 2.25rem)",
            fontWeight: 700,
            marginBottom: "0.25rem",
          }}
        >
          {chapter.title}
        </h1>
        <p
          className="en-text"
          style={{
            fontStyle: "italic",
            color: "var(--color-ink-light)",
            fontSize: "1.125rem",
          }}
        >
          {chapter.title_en}
        </p>
      </header>

      {/* Controls Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "1rem",
          marginBottom: "2.5rem",
          padding: "0.75rem 1rem",
          borderRadius: "0.5rem",
          backgroundColor: "var(--color-card)",
          border: "1px solid var(--color-divider)",
        }}
      >
        {/* Bilingual Toggle */}
        <button
          onClick={() => setBilingual(!bilingual)}
          style={{
            padding: "0.375rem 0.75rem",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
            cursor: "pointer",
            border: "1px solid var(--color-divider)",
            backgroundColor: bilingual ? "var(--color-accent)" : "transparent",
            color: bilingual ? "#fff" : "var(--color-ink-light)",
            transition: "all 0.2s ease",
            fontFamily,
          }}
        >
          {t("chapter.bilingual", locale)}
        </button>

        {/* Pinyin Toggle */}
        <button
          onClick={() => setShowPinyin(!showPinyin)}
          style={{
            padding: "0.375rem 0.75rem",
            borderRadius: "0.375rem",
            fontSize: "0.875rem",
            cursor: "pointer",
            border: "1px solid var(--color-divider)",
            backgroundColor: showPinyin ? "var(--color-accent)" : "transparent",
            color: showPinyin ? "#fff" : "var(--color-ink-light)",
            transition: "all 0.2s ease",
            fontFamily,
          }}
        >
          {t("chapter.pinyin", locale)}
        </button>

        {/* Font Size Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
          <button
            onClick={() => setFontSizeIndex((i) => Math.max(0, i - 1))}
            disabled={fontSizeIndex === 0}
            style={{
              padding: "0.375rem 0.625rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
              cursor: fontSizeIndex === 0 ? "default" : "pointer",
              border: "1px solid var(--color-divider)",
              backgroundColor: "transparent",
              color:
                fontSizeIndex === 0
                  ? "var(--color-ink-faint)"
                  : "var(--color-ink-light)",
              transition: "all 0.2s ease",
            }}
          >
            A-
          </button>
          <button
            onClick={() =>
              setFontSizeIndex((i) => Math.min(fontSizes.length - 1, i + 1))
            }
            disabled={fontSizeIndex === fontSizes.length - 1}
            style={{
              padding: "0.375rem 0.625rem",
              borderRadius: "0.375rem",
              fontSize: "0.875rem",
              cursor:
                fontSizeIndex === fontSizes.length - 1 ? "default" : "pointer",
              border: "1px solid var(--color-divider)",
              backgroundColor: "transparent",
              color:
                fontSizeIndex === fontSizes.length - 1
                  ? "var(--color-ink-faint)"
                  : "var(--color-ink-light)",
              transition: "all 0.2s ease",
            }}
          >
            A+
          </button>
        </div>
      </div>

      {/* Content Area */}
      <section style={{ marginBottom: "2rem" }}>
        {showPinyin ? (
          <p className={`cn-text ruby-pinyin ${fontSize}`} style={{ marginBottom: "1rem" }}>
            {renderRubyText(chapter.content_cn, chapter.pinyin)}
          </p>
        ) : (
          <p className={`cn-text ${fontSize}`} style={{ marginBottom: "1rem" }}>
            {chapter.content_cn}
          </p>
        )}

        {bilingual && (
          <p
            className="en-text"
            style={{
              fontStyle: "italic",
              borderLeft: "2px solid var(--color-accent)",
              paddingLeft: "1.25rem",
              marginTop: "1.5rem",
              color: "var(--color-ink-light)",
              lineHeight: 1.9,
            }}
          >
            {chapter.translation_en}
          </p>
        )}
      </section>

      <hr className="dao-divider" />

      {/* Interpretation Section */}
      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            marginBottom: "1rem",
            fontSize: "1.25rem",
            fontWeight: 600,
          }}
        >
          <span style={{ fontFamily }}>
            {t("chapter.interpretationTitle", locale)}
          </span>
        </h2>
        <p className="cn-text" style={{ color: "var(--color-ink-light)", lineHeight: 2 }}>
          {chapter.interpretation}
        </p>
      </section>

      <hr className="dao-divider" />

      {/* AI Commentary Section */}
      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            marginBottom: "1rem",
            fontSize: "1.25rem",
            fontWeight: 600,
          }}
        >
          <span style={{ fontFamily }}>
            {t("chapter.aiTitle", locale)}
          </span>
        </h2>
        <div
          style={{
            backgroundColor: "var(--color-card)",
            borderRadius: "0.5rem",
            padding: "1.5rem",
            border: "1px solid var(--color-divider)",
          }}
        >
          <p
            className="cn-text"
            style={{ color: "var(--color-ink-light)", lineHeight: 2 }}
          >
            {chapter.ai_comment}
          </p>
        </div>
      </section>

      <hr className="dao-divider" />

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        {prevChapter ? (
          <Link
            href={`/read/${prevChapter}`}
            style={{
              display: "flex",
              flexDirection: "column",
              textDecoration: "none",
              color: "var(--color-ink-light)",
              padding: "0.75rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid var(--color-divider)",
              transition: "all 0.2s ease",
              maxWidth: "45%",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: "var(--color-ink-lighter)",
                fontFamily,
              }}
            >
              ← {t("chapter.prev", locale)}
            </span>
            <span className="cn-text" style={{ fontSize: "0.875rem" }}>
              第{prevChapter}章
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextChapter ? (
          <Link
            href={`/read/${nextChapter}`}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              textDecoration: "none",
              color: "var(--color-ink-light)",
              padding: "0.75rem 1rem",
              borderRadius: "0.5rem",
              border: "1px solid var(--color-divider)",
              transition: "all 0.2s ease",
              maxWidth: "45%",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: "var(--color-ink-lighter)",
                fontFamily,
              }}
            >
              {t("chapter.next", locale)} →
            </span>
            <span className="cn-text" style={{ fontSize: "0.875rem" }}>
              第{nextChapter}章
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </main>
  );
}
