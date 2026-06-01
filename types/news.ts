export type DisplayLanguage = "ha" | "en";

export type SourceSlug =
  | "bbc-hausa"
  | "voa-hausa"
  | "dw-hausa"
  | "daily-trust"
  | "premium-times"
  | "all";

export interface NewsSource {
  name: string;
  slug: Exclude<SourceSlug, "all">;
  language: "ha" | "en";
  feedUrl: string;
  homepage: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  link: string;
  source: string;
  sourceSlug: Exclude<SourceSlug, "all">;
  sourceHomepage: string;
  originalLanguage: "ha" | "en";
  publishedAt: string;
  categoryLabelHa: string;
  readingTimeLabelHa: string;
  originalHeadline: string;
  originalSummary: string;
  hausaHeadline: string;
  hausaSummary: string;
  englishHeadline?: string;
  englishSummary?: string;
  aiTranslated: boolean;
  aiLocalized: boolean;
}

export interface NewsResponse {
  articles: NewsArticle[];
  fetchedAt: string;
}

export interface TranslationPayload {
  headline: string;
  summary: string;
  categoryLabelHa: string;
  readingTimeLabelHa: string;
}
