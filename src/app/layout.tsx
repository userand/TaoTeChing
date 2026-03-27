import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "TaoTeChing - 道德经 | Ancient Wisdom for Modern Minds",
    template: "%s | TaoTeChing 道德经",
  },
  description: "Read the Tao Te Ching (道德经) in Chinese and English. Beautiful bilingual reading experience with pinyin, translations, and philosophical commentary.",
  keywords: ["Tao Te Ching", "道德经", "Dao De Jing", "Laozi", "Taoism", "philosophy", "Chinese philosophy", "bilingual"],
  openGraph: {
    title: "TaoTeChing - 道德经",
    description: "Ancient Wisdom for Modern Minds",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Noto+Serif+SC:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col" style={{ fontFamily: "'EB Garamond', 'Noto Serif SC', Georgia, serif" }}>
        <ThemeProvider>
          <LanguageProvider>
            <div className="grain-overlay" aria-hidden="true" />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
