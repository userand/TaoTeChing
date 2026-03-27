"use client";

import { useState } from "react";
import Link from "next/link";
import { chapters } from "@/data/chapters";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

interface SearchResult {
  chapter: number;
  title: string;
  title_en: string;
  matchedText: string;
  matchField: string;
}

function getSnippet(text: string, query: string, radius = 40): string {
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return text.slice(0, 80) + "...";
  const start = Math.max(0, idx - radius);
  const end = Math.min(text.length, idx + query.length + radius);
  let snippet = "";
  if (start > 0) snippet += "...";
  snippet += text.slice(start, end);
  if (end < text.length) snippet += "...";
  return snippet;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { locale } = useLanguage();

  const results: SearchResult[] = (() => {
    const q = query.trim();
    if (!q) return [];

    const matched: SearchResult[] = [];

    // Check if query is a chapter number
    const num = parseInt(q, 10);
    if (!isNaN(num) && num >= 1 && num <= 81) {
      const ch = chapters.find((c) => c.chapter === num);
      if (ch) {
        matched.push({
          chapter: ch.chapter,
          title: ch.title,
          title_en: ch.title_en,
          matchedText: ch.content_cn.slice(0, 80) + "...",
          matchField: "chapter",
        });
      }
    }

    // Search through chapter content
    for (const ch of chapters) {
      // Skip if already matched by number
      if (matched.some((m) => m.chapter === ch.chapter)) continue;

      const fields: { key: string; value: string }[] = [
        { key: "content_cn", value: ch.content_cn },
        { key: "translation_en", value: ch.translation_en },
        { key: "interpretation", value: ch.interpretation },
        { key: "title", value: ch.title + " " + ch.title_en },
      ];

      for (const field of fields) {
        if (field.value.toLowerCase().includes(q.toLowerCase())) {
          matched.push({
            chapter: ch.chapter,
            title: ch.title,
            title_en: ch.title_en,
            matchedText: getSnippet(field.value, q),
            matchField: field.key,
          });
          break;
        }
      }
    }

    return matched;
  })();

  return (
    <main
      className="animate-fade-in"
      style={{ maxWidth: "48rem", marginInline: "auto", padding: "3rem 1.5rem" }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1
          className={locale === "cn" ? "cn-text" : "en-text"}
          style={{
            fontSize: "clamp(2rem, 5vw, 2.5rem)",
            color: "var(--color-ink)",
            marginBottom: "0.5rem",
          }}
        >
          {t("search.title", locale)}
        </h1>
      </header>

      {/* Search Input */}
      <div style={{ marginBottom: "2.5rem" }}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search.placeholder", locale)}
          style={{
            width: "100%",
            border: "none",
            borderBottom: "1.5px solid var(--color-divider)",
            background: "transparent",
            color: "var(--color-ink)",
            fontSize: "1.15rem",
            padding: "0.75rem 0",
            outline: "none",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "inherit",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderBottomColor = "var(--color-ink)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderBottomColor = "var(--color-divider)";
          }}
        />
      </div>

      {/* Results */}
      {query.trim() === "" && (
        <p
          style={{
            textAlign: "center",
            color: "var(--color-ink-lighter)",
            fontSize: "0.95rem",
            lineHeight: 1.8,
            marginTop: "3rem",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "inherit",
          }}
        >
          {t("search.hint", locale)}{" "}
          <span className="cn-text" style={{ color: "var(--color-ink-light)" }}>
            无为
          </span>
          ,{" "}
          <span style={{ color: "var(--color-ink-light)" }}>water</span>,{" "}
          {t("search.hintOr", locale)}
        </p>
      )}

      {query.trim() !== "" && results.length === 0 && (
        <p
          style={{
            textAlign: "center",
            color: "var(--color-ink-lighter)",
            fontSize: "0.95rem",
            marginTop: "3rem",
            fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "inherit",
          }}
        >
          {t("search.noResults", locale, { q: query })}
        </p>
      )}

      {results.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--color-ink-lighter)",
              letterSpacing: "0.05em",
              marginBottom: "0.5rem",
              fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "inherit",
            }}
          >
            {t("search.resultCount", locale, {
              n: results.length,
              s: results.length !== 1 ? "s" : "",
            })}
          </p>

          {results.map((r) => (
            <Link
              key={r.chapter}
              href={`/read/${r.chapter}`}
              className="chapter-card"
              style={{
                display: "block",
                padding: "1.25rem 1.5rem",
                textDecoration: "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "0.75rem",
                  marginBottom: "0.5rem",
                }}
              >
                <span
                  className="cn-text"
                  style={{ fontSize: "1rem", color: "var(--color-ink)" }}
                >
                  {r.title}
                </span>
                <span
                  className="en-text"
                  style={{
                    fontSize: "0.85rem",
                    fontStyle: "italic",
                    color: "var(--color-ink-lighter)",
                  }}
                >
                  {r.title_en}
                </span>
              </div>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--color-ink-light)",
                  lineHeight: 1.7,
                }}
                dangerouslySetInnerHTML={{
                  __html: r.matchedText.replace(
                    new RegExp(
                      `(${query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
                      "gi"
                    ),
                    '<mark style="background: var(--color-accent-light); color: var(--color-ink); padding: 0 2px;">$1</mark>'
                  ),
                }}
              />
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
