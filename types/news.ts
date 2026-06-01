export const CATEGORIES = [
  "Siyasa",
  "Kasuwanci",
  "Lafiya",
  "Ilimi",
  "Wasanni",
  "Duniya",
  "Arewa",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type LanguageMode = "ha" | "en" | "both";

export interface Translation {
  headline: string;
  summary: string;
  body: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  body: string;
  category: Category;
  timestamp: string;
  imagePrompt: string;
  translation?: Translation;
}

export interface NewsResponse {
  articles: NewsArticle[];
}
