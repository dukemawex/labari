"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { DisplayLanguage } from "@/types/news";

interface LanguageContextValue {
  language: DisplayLanguage;
  setLanguage: (language: DisplayLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<DisplayLanguage>("ha");

  useEffect(() => {
    const saved = window.localStorage.getItem("labari-language") as DisplayLanguage | null;
    if (saved === "ha" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = useCallback((mode: DisplayLanguage) => {
    setLanguageState(mode);
    window.localStorage.setItem("labari-language", mode);
  }, []);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
