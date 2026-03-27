"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

type Locale = "cn" | "en";

interface LanguageContextType {
  locale: Locale;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  locale: "cn",
  toggleLocale: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("cn");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved === "cn" || saved === "en") {
      setLocale(saved);
    }
    setMounted(true);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => {
      const next = prev === "cn" ? "en" : "cn";
      localStorage.setItem("locale", next);
      return next;
    });
  }, []);

  if (!mounted) {
    return <LanguageContext.Provider value={{ locale: "cn", toggleLocale }}>{children}</LanguageContext.Provider>;
  }

  return (
    <LanguageContext.Provider value={{ locale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
