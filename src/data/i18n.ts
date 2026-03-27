type Locale = "cn" | "en";

const translations: Record<string, { cn: string; en: string }> = {
  // Navbar
  "nav.read": { cn: "阅读", en: "Read" },
  "nav.daily": { cn: "每日一句", en: "Daily Quote" },
  "nav.ebook": { cn: "电子书", en: "Ebook" },
  "nav.about": { cn: "关于", en: "About" },
  "nav.search": { cn: "搜索", en: "Search" },

  // Home page
  "home.subtitle": { cn: "古老智慧，现代心灵", en: "Ancient Wisdom for Modern Minds" },
  "home.begin": { cn: "开始阅读", en: "Begin Reading" },
  "home.chapterCount": { cn: "八十一章", en: "Eighty-One Chapters" },
  "home.todayTitle": { cn: "今日一章", en: "Chapter of the Day" },
  "home.todaySub": { cn: "Chapter of the Day", en: "Chapter of the Day" },
  "home.quoteTitle": { cn: "随机一句", en: "Words of Wisdom" },
  "home.quoteSub": { cn: "Words of Wisdom", en: "Words of Wisdom" },
  "home.another": { cn: "换一句", en: "Another" },
  "home.exploreTitle": { cn: "探索", en: "Explore" },
  "home.exploreSub": { cn: "Explore", en: "Explore" },
  "home.readAll": { cn: "阅读全文", en: "Read All" },
  "home.readAllSub": { cn: "八十一章完整阅读", en: "Read All 81 Chapters" },
  "home.dailyInspiration": { cn: "每日一句", en: "Daily Inspiration" },
  "home.dailyInspirationSub": { cn: "每日智慧语录", en: "Daily Inspiration" },
  "home.ebookTitle": { cn: "电子书", en: "Ebook" },
  "home.ebookSub": { cn: "下载电子书", en: "Download Ebook" },
  "home.readMore": { cn: "阅读更多", en: "Read more" },
  "home.chapter": { cn: "第{n}章", en: "Chapter {n}" },

  // Read page
  "read.title": { cn: "道德经全文", en: "The Complete Tao Te Ching" },
  "read.subtitle": { cn: "八十一章完整阅读", en: "All Eighty-One Chapters" },
  "read.description": {
    cn: "《道德经》由老子于两千五百多年前所著，共八十一章，探讨道的本质与和谐生活的艺术。",
    en: "The Tao Te Ching, written by Laozi over 2,500 years ago, consists of 81 short chapters exploring the nature of the Tao and the art of living in harmony.",
  },

  // Chapter content
  "chapter.bilingual": { cn: "中英对照", en: "Bilingual" },
  "chapter.pinyin": { cn: "拼音", en: "Pinyin" },
  "chapter.interpretationTitle": { cn: "白话译文", en: "Modern Interpretation" },
  "chapter.interpretationSub": { cn: "Modern Interpretation", en: "Modern Interpretation" },
  "chapter.aiTitle": { cn: "AI 解读", en: "Philosophical Insight" },
  "chapter.aiSub": { cn: "Philosophical Insight", en: "Philosophical Insight" },
  "chapter.prev": { cn: "上一章", en: "Previous" },
  "chapter.next": { cn: "下一章", en: "Next" },

  // Daily page
  "daily.title": { cn: "每日一句", en: "Daily Wisdom" },
  "daily.subtitle": { cn: "每日智慧", en: "Daily Wisdom" },
  "daily.newQuote": { cn: "换一句", en: "New Quote" },
  "daily.moreQuotes": { cn: "更多名句", en: "More Quotes" },

  // Ebook page
  "ebook.title": { cn: "电子书下载", en: "Download Ebook" },
  "ebook.subtitle": { cn: "下载中心", en: "Download Center" },
  "ebook.description": {
    cn: "我们正在精心排版《道德经》的多种格式版本。每个版本都力求在尊重原文的同时，提供舒适的跨设备阅读体验。",
    en: "We are preparing beautifully typeset editions of the Tao Te Ching in multiple formats. Each edition is carefully designed to honor the original text while providing a comfortable reading experience across devices.",
  },
  "ebook.comingSoon": { cn: "即将推出", en: "Coming Soon" },
  "ebook.minimalist.title": { cn: "极简版 PDF", en: "Minimalist Edition" },
  "ebook.minimalist.desc": {
    cn: "八十一章中文原文，简洁排版。适合熟悉古典中文的读者。",
    en: "The original Chinese text of all 81 chapters in a clean, minimal layout. Perfect for readers comfortable with classical Chinese.",
  },
  "ebook.bilingual.title": { cn: "中英对照版 PDF", en: "Bilingual Edition" },
  "ebook.bilingual.desc": {
    cn: "中文原文配以英文对照翻译，适合语言学习者和比较研究。",
    en: "Chinese original with side-by-side English translation. Ideal for language learners and comparative study.",
  },
  "ebook.annotated.title": { cn: "注释版 PDF", en: "Annotated Edition" },
  "ebook.annotated.desc": {
    cn: "包含现代释义、哲学评论和 AI 解读的完整版本。",
    en: "Comprehensive edition with modern interpretation, philosophical commentary, and AI-powered insights for each chapter.",
  },
  "ebook.epub.title": { cn: "EPUB 版", en: "EPUB Edition" },
  "ebook.epub.desc": {
    cn: "自适应排版，针对 Kindle、Kobo 和 Apple Books 等电子阅读器优化。",
    en: "Reflowable format optimized for e-readers like Kindle, Kobo, and Apple Books. Read comfortably on any device.",
  },

  // About page
  "about.title": { cn: "关于", en: "About" },
  "about.subtitle": { cn: "关于本项目", en: "About This Project" },
  "about.taoTitle": { cn: "关于《道德经》", en: "About the Tao Te Ching" },
  "about.taoContent": {
    cn: "《道德经》是中国古代哲学经典，传为老子所作，成书于公元前六世纪左右。全书仅五千余字，分为八十一章，阐述了道家思想的核心——道的本质、对立统一、简朴的力量与无为的艺术。它是世界文学中被翻译最多的作品之一，持续启迪着跨越文化与世纪的求道者。",
    en: 'The Tao Te Ching (道德经) is an ancient Chinese philosophical text attributed to Laozi (老子), written around the 6th century BCE. In just 5,000 characters divided into 81 brief chapters, it lays out the principles of Taoism — exploring the nature of the Tao (the Way), the interplay of opposites, the power of simplicity, and the art of effortless action (wu wei, 无为). It is one of the most translated works in world literature and continues to inspire seekers of wisdom across cultures and centuries.',
  },
  "about.platformTitle": { cn: "关于本平台", en: "About This Platform" },
  "about.platformContent": {
    cn: "本平台致力于让《道德经》的永恒智慧走进现代全球读者的视野。通过中文原文与英文翻译对照呈现，辅以拼音注音、现代释义和 AI 点评，架起古代哲学与当代理解之间的桥梁。无论您是重温经典的中文读者，还是初识老子的英文读者，这种双语阅读方式都邀请您从多个层面与原文互动。",
    en: "This platform is dedicated to making the timeless wisdom of the Tao Te Ching accessible to a modern, global audience. By presenting the original Chinese text alongside English translations, pinyin pronunciation, modern interpretations, and AI-powered commentary, we hope to bridge the gap between ancient philosophy and contemporary understanding.",
  },
  "about.featuresTitle": { cn: "平台功能", en: "Features" },
  "about.feature.chapters": { cn: "八十一章全文", en: "All 81 chapters with original text" },
  "about.feature.bilingual": { cn: "中英双语", en: "Bilingual Chinese-English reading" },
  "about.feature.pinyin": { cn: "拼音注音", en: "Pinyin pronunciation guide" },
  "about.feature.interpretation": { cn: "现代释义", en: "Modern Chinese interpretation" },
  "about.feature.ai": { cn: "AI 评论", en: "AI-powered philosophical commentary" },
  "about.feature.daily": { cn: "每日一句", en: "Daily wisdom quotes" },

  // Search page
  "search.title": { cn: "搜索", en: "Search" },
  "search.subtitle": { cn: "全文搜索", en: "Search" },
  "search.placeholder": { cn: "输入关键词或章节编号搜索…", en: "Search by keyword or chapter number..." },
  "search.hint": { cn: "试试搜索", en: "Try searching for" },
  "search.hintOr": { cn: "或章节编号", en: "or chapter numbers" },
  "search.noResults": { cn: "\u201C{q}\u201D未找到相关结果", en: 'No results found for "{q}"' },
  "search.resultCount": { cn: "找到 {n} 条结果", en: "{n} result{s} found" },

  // Footer
  "footer.slogan": { cn: "在数字时代探索古老智慧", en: "Exploring ancient wisdom in the digital age" },
  "footer.navigate": { cn: "导航", en: "Navigate" },
  "footer.connect": { cn: "联系", en: "Connect" },
  "footer.copyright": {
    cn: "© 2026 TaoTeChing. 道可道，非常道。",
    en: "© 2026 TaoTeChing. The Tao that can be told is not the eternal Tao.",
  },
};

export function t(key: string, locale: Locale, replacements?: Record<string, string | number>): string {
  const entry = translations[key];
  if (!entry) return key;
  let text = entry[locale];
  if (replacements) {
    for (const [k, v] of Object.entries(replacements)) {
      text = text.replace(`{${k}}`, String(v));
    }
  }
  return text;
}
