"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/language-context";
import type { LanguageMode } from "@/types/news";

const OPTIONS: Array<{ key: LanguageMode; label: string; aria: string }> = [
  { key: "ha", label: "🇳🇬 Hausa", aria: "Canza zuwa Hausa" },
  { key: "en", label: "English 🌍", aria: "Switch to English" },
  { key: "both", label: "Hausa + English", aria: "Show bilingual view" },
];

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Zaɓin harshe / Language switcher">
      {OPTIONS.map((option) => (
        <Button
          key={option.key}
          variant={language === option.key ? "default" : "secondary"}
          size="sm"
          onClick={() => setLanguage(option.key)}
          aria-label={option.aria}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
