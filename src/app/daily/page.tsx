"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { famousQuotes, chapters } from "@/data/chapters";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

export default function DailyPage() {
  const [currentQuote, setCurrentQuote] = useState(famousQuotes[0]);
  const [displayQuotes, setDisplayQuotes] = useState(famousQuotes.slice(0, 6));
  const { locale } = useLanguage();

  const pickRandomQuote = () => {
    let idx: number;
    do {
      idx = Math.floor(Math.random() * famousQuotes.length);
    } while (famousQuotes[idx].text_cn === currentQuote.text_cn && famousQuotes.length > 1);
    setCurrentQuote(famousQuotes[idx]);
  };

  useEffect(() => {
    pickRandomQuote();
    // Pick 6 random quotes for the grid
    const shuffled = [...famousQuotes].sort(() => Math.random() - 0.5);
    setDisplayQuotes(shuffled.slice(0, 6));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const chapterForQuote = chapters.find((c) => c.chapter === currentQuote.chapter);

  return (
    <main
      className="animate-fade-in"
      style={{ maxWidth: "56rem", marginInline: "auto", padding: "3rem 1.5rem" }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "clamp(2rem, 5vw, 2.5rem)",
            color: "var(--color-ink)",
            marginBottom: "0.5rem",
          }}
        >
          {t("daily.title", locale)}
        </h1>
      </header>

      {/* Featured Quote */}
      <section
        style={{
          textAlign: "center",
          padding: "3rem 2rem",
          marginBottom: "2rem",
        }}
      >
        <p
          className="cn-text"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            color: "var(--color-ink)",
            lineHeight: 1.8,
            marginBottom: "1.5rem",
          }}
        >
          {currentQuote.text_cn}
        </p>
        <p
          className="en-text"
          style={{
            fontStyle: "italic",
            fontSize: "1.125rem",
            color: "var(--color-ink-light)",
            lineHeight: 1.8,
            maxWidth: "36rem",
            marginInline: "auto",
            marginBottom: "1.5rem",
          }}
        >
          {currentQuote.text_en}
        </p>
        <Link
          href={`/read/${currentQuote.chapter}`}
          style={{
            color: "var(--color-accent)",
            fontSize: "0.875rem",
            letterSpacing: "0.05em",
          }}
        >
          — {chapterForQuote?.title ?? `第${currentQuote.chapter}章`} &middot;{" "}
          {chapterForQuote?.title_en ?? `Chapter ${currentQuote.chapter}`}
        </Link>

        <div style={{ marginTop: "2rem" }}>
          <button
            onClick={pickRandomQuote}
            style={{
              border: "1px solid var(--color-ink)",
              color: "var(--color-ink)",
              background: "transparent",
              padding: "0.6rem 2rem",
              fontSize: "0.8rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-ink)";
              e.currentTarget.style.color = "var(--color-parchment)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--color-ink)";
            }}
          >
            {t("daily.newQuote", locale)}
          </button>
        </div>
      </section>

      {/* Divider */}
      <div className="dao-divider" />

      {/* More Quotes Grid */}
      <section style={{ marginTop: "3rem" }}>
        <h2
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            textAlign: "center",
            fontSize: "1.25rem",
            color: "var(--color-ink)",
            marginBottom: "2rem",
          }}
        >
          {t("daily.moreQuotes", locale)}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(16rem, 1fr))",
            gap: "1.5rem",
          }}
        >
          {displayQuotes.map((q, i) => {
            const ch = chapters.find((c) => c.chapter === q.chapter);
            return (
              <Link
                key={i}
                href={`/read/${q.chapter}`}
                className="chapter-card"
                style={{
                  display: "block",
                  padding: "1.5rem",
                  textDecoration: "none",
                }}
              >
                <p
                  className="cn-text"
                  style={{
                    fontSize: "1rem",
                    color: "var(--color-ink)",
                    lineHeight: 1.8,
                    marginBottom: "0.75rem",
                  }}
                >
                  {q.text_cn}
                </p>
                <p
                  className="en-text"
                  style={{
                    fontStyle: "italic",
                    fontSize: "0.8rem",
                    color: "var(--color-ink-light)",
                    lineHeight: 1.6,
                    marginBottom: "0.5rem",
                  }}
                >
                  {q.text_en}
                </p>
                <p
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--color-ink-lighter)",
                    letterSpacing: "0.05em",
                  }}
                >
                  {ch?.title ?? `第${q.chapter}章`}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
