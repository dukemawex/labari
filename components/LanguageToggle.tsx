"use client";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/language-context";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-2" role="group" aria-label="Zaɓin harshe">
      <Button
        size="sm"
        variant={language === "ha" ? "default" : "secondary"}
        onClick={() => setLanguage("ha")}
      >
        Hausa
      </Button>
      <Button
        size="sm"
        variant={language === "en" ? "default" : "secondary"}
        onClick={() => setLanguage("en")}
      >
        English
      </Button>
    </div>
  );
}
