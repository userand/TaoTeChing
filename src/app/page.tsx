"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { chapters, famousQuotes } from "@/data/chapters";
import { useLanguage } from "@/components/LanguageProvider";
import { t } from "@/data/i18n";

export default function Home() {
  const [randomQuote, setRandomQuote] = useState(famousQuotes[0]);
  const { locale } = useLanguage();

  const todayChapter = useMemo(() => {
    return chapters[new Date().getDate() % 81];
  }, []);

  const pickRandomQuote = () => {
    const idx = Math.floor(Math.random() * famousQuotes.length);
    setRandomQuote(famousQuotes[idx]);
  };

  useEffect(() => {
    pickRandomQuote();
  }, []);

  return (
    <main>
      {/* ===== Hero Section ===== */}
      <section
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
      >
        {/* Large decorative character */}
        <div
          className="pointer-events-none absolute select-none text-[12rem] font-bold leading-none opacity-[0.04]"
          style={{ color: "var(--color-ink)" }}
          aria-hidden="true"
        >
          道
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 text-center animate-fade-in">
          <h1
            className="cn-text text-5xl md:text-7xl"
            style={{ color: "var(--color-ink)" }}
          >
            道德经
          </h1>
          <p
            className="en-text text-lg uppercase tracking-[0.3em]"
            style={{ color: "var(--color-ink-light)" }}
          >
            Tao Te Ching
          </p>
          <p
            className="mt-2 max-w-md text-base italic animate-fade-in-delay-1"
            style={{
              color: "var(--color-ink-light)",
              fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
            }}
          >
            {t("home.subtitle", locale)}
          </p>

          <Link
            href="/read"
            className="mt-8 inline-block border px-8 py-3 text-sm uppercase tracking-widest transition-all duration-300 hover:bg-[var(--color-ink)] hover:text-[var(--color-parchment)] animate-fade-in-delay-2"
            style={{
              borderColor: "var(--color-ink)",
              color: "var(--color-ink)",
              fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
            }}
          >
            {t("home.begin", locale)} &rarr;
          </Link>

        </div>
      </section>

      {/* ===== Divider ===== */}
      <div className="dao-divider" />

      {/* ===== Today's Chapter (今日一章) ===== */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center animate-fade-in">
            <h2
              className="text-3xl md:text-4xl"
              style={{
                color: "var(--color-ink)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {locale === "cn" ? "今日一章" : "Chapter of the Day"}
            </h2>
          </div>

          <Link
            href={`/read/${todayChapter.chapter}`}
            className="chapter-card group block rounded-sm p-8 md:p-12 transition-colors duration-300 animate-fade-in-delay-1"
            style={{
              backgroundColor: "var(--color-card)",
              border: "1px solid var(--color-divider)",
            }}
          >
            <p
              className="cn-text text-lg md:text-xl mb-1"
              style={{ color: "var(--color-accent)" }}
            >
              {todayChapter.title}
            </p>
            <p
              className="en-text text-xs uppercase tracking-wider mb-6"
              style={{ color: "var(--color-ink-lighter)" }}
            >
              {todayChapter.title_en}
            </p>
            <p
              className="cn-text text-base md:text-lg leading-relaxed mb-4"
              style={{ color: "var(--color-ink)" }}
            >
              {todayChapter.content_cn.slice(0, 60)}...
            </p>
            <p
              className="en-text text-sm leading-relaxed italic"
              style={{ color: "var(--color-ink-light)" }}
            >
              {todayChapter.translation_en.slice(0, 80)}...
            </p>
            <span
              className="mt-6 inline-block text-sm tracking-wider transition-transform duration-300 group-hover:translate-x-1"
              style={{
                color: "var(--color-accent)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {t("home.readMore", locale)} &rarr;
            </span>
          </Link>
        </div>
      </section>

      {/* ===== Divider ===== */}
      <div className="dao-divider" />

      {/* ===== Random Quote (随机一句) ===== */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center animate-fade-in">
            <h2
              className="text-3xl md:text-4xl"
              style={{
                color: "var(--color-ink)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {locale === "cn" ? "随机一句" : "Words of Wisdom"}
            </h2>
          </div>

          <div className="text-center animate-fade-in-delay-1">
            <p
              className="cn-text text-2xl md:text-3xl leading-relaxed mb-6"
              style={{ color: "var(--color-ink)" }}
            >
              {randomQuote.text_cn}
            </p>
            <p
              className="en-text text-base md:text-lg italic leading-relaxed mb-8"
              style={{ color: "var(--color-ink-light)" }}
            >
              {randomQuote.text_en}
            </p>
            <Link
              href={`/read/${randomQuote.chapter}`}
              className="text-sm tracking-wider transition-colors duration-300 hover:underline"
              style={{ color: "var(--color-accent)" }}
            >
              {locale === "cn" ? `第${randomQuote.chapter}章` : `Chapter ${randomQuote.chapter}`}
            </Link>
            <div className="mt-6">
              <button
                onClick={pickRandomQuote}
                className="inline-block cursor-pointer border px-6 py-2 text-sm tracking-wider transition-all duration-300 hover:bg-[var(--color-ink)] hover:text-[var(--color-parchment)]"
                style={{
                  borderColor: "var(--color-divider)",
                  color: "var(--color-ink-light)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.another", locale)} &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Divider ===== */}
      <div className="dao-divider" />

      {/* ===== Quick Access Grid (探索) ===== */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center animate-fade-in">
            <h2
              className="text-3xl md:text-4xl"
              style={{
                color: "var(--color-ink)",
                fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
              }}
            >
              {locale === "cn" ? "探索" : "Explore"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3 animate-fade-in-delay-1">
            {/* Card 1: Read All */}
            <Link
              href="/read"
              className="group relative overflow-hidden rounded-sm p-8 text-center transition-colors duration-300"
              style={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-divider)",
              }}
            >
              <div
                className="pointer-events-none mb-4 select-none text-5xl opacity-10"
                style={{ color: "var(--color-ink)" }}
                aria-hidden="true"
              >
                經
              </div>
              <h3
                className="text-xl mb-1"
                style={{
                  color: "var(--color-ink)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.readAll", locale)}
              </h3>
              <p
                className="text-xs uppercase tracking-wider mb-4"
                style={{
                  color: "var(--color-ink-lighter)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.readAllSub", locale)}
              </p>
              <span
                className="text-sm transition-transform duration-300 group-hover:translate-x-1 inline-block"
                style={{ color: "var(--color-accent)" }}
              >
                &rarr;
              </span>
            </Link>

            {/* Card 2: Daily Inspiration */}
            <Link
              href="/daily"
              className="group relative overflow-hidden rounded-sm p-8 text-center transition-colors duration-300"
              style={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-divider)",
              }}
            >
              <div
                className="pointer-events-none mb-4 select-none text-5xl opacity-10"
                style={{ color: "var(--color-ink)" }}
                aria-hidden="true"
              >
                悟
              </div>
              <h3
                className="text-xl mb-1"
                style={{
                  color: "var(--color-ink)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.dailyInspiration", locale)}
              </h3>
              <p
                className="text-xs uppercase tracking-wider mb-4"
                style={{
                  color: "var(--color-ink-lighter)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.dailyInspirationSub", locale)}
              </p>
              <span
                className="text-sm transition-transform duration-300 group-hover:translate-x-1 inline-block"
                style={{ color: "var(--color-accent)" }}
              >
                &rarr;
              </span>
            </Link>

            {/* Card 3: Ebook */}
            <Link
              href="/ebook"
              className="group relative overflow-hidden rounded-sm p-8 text-center transition-colors duration-300"
              style={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-divider)",
              }}
            >
              <div
                className="pointer-events-none mb-4 select-none text-5xl opacity-10"
                style={{ color: "var(--color-ink)" }}
                aria-hidden="true"
              >
                書
              </div>
              <h3
                className="text-xl mb-1"
                style={{
                  color: "var(--color-ink)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.ebookTitle", locale)}
              </h3>
              <p
                className="text-xs uppercase tracking-wider mb-4"
                style={{
                  color: "var(--color-ink-lighter)",
                  fontFamily: locale === "cn" ? "'Noto Serif SC', serif" : "'EB Garamond', serif",
                }}
              >
                {t("home.ebookSub", locale)}
              </p>
              <span
                className="text-sm transition-transform duration-300 group-hover:translate-x-1 inline-block"
                style={{ color: "var(--color-accent)" }}
              >
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
