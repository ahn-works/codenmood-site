"use client";

import { useEffect, useState } from "react";
import { CONTENT, Lang } from "@/lib/i18n";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ProductsSection } from "./ProductsSection";
import { TechBentoSection } from "./TechBentoSection";
import { AboutSection } from "./AboutSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { LegalModal } from "./LegalModal";

export function HomeClient() {
  const [lang, setLang] = useState<Lang>("ko");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [legalDoc, setLegalDoc] = useState<"privacy" | "terms" | null>(null);

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("cm_lang");
      if (savedLang === "ko" || savedLang === "en") {
        setLang(savedLang);
      }

      const savedTheme = window.localStorage.getItem("cm_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      }
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("cm_lang", lang);
      window.localStorage.setItem("cm_theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [lang, theme]);

  const content = CONTENT[lang];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "ko" ? "en" : "ko"))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
        content={content.nav}
      />

      <main>
        <Hero content={content.hero} />
        <ProductsSection content={content.products} />
        <TechBentoSection content={content.tech} />
        <AboutSection content={content.about} />
        <FaqSection content={content.faq} />
        <ContactSection
          content={content.contact}
          onOpenPrivacy={() => setLegalDoc("privacy")}
        />
      </main>

      <Footer
        content={content.footer}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <LegalModal
        docType={legalDoc}
        siteLang={lang}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
