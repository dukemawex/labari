import type { NewsSource, SourceSlug } from "@/types/news";

export const RSS_FEEDS: NewsSource[] = [
  {
    name: "BBC Hausa",
    slug: "bbc-hausa",
    language: "ha",
    feedUrl: "https://feeds.bbci.co.uk/hausa/rss.xml",
    homepage: "https://www.bbc.com/hausa",
  },
  {
    name: "VOA Hausa",
    slug: "voa-hausa",
    language: "ha",
    feedUrl: "https://www.voahausa.com/api/zmgqoeivle",
    homepage: "https://www.voahausa.com",
  },
  {
    name: "DW Hausa",
    slug: "dw-hausa",
    language: "ha",
    feedUrl: "https://rss.dw.com/xml/rss-ha-all",
    homepage: "https://www.dw.com/ha",
  },
  {
    name: "Daily Trust",
    slug: "daily-trust",
    language: "en",
    feedUrl: "https://dailytrust.com/feed",
    homepage: "https://dailytrust.com",
  },
  {
    name: "Premium Times",
    slug: "premium-times",
    language: "en",
    feedUrl: "https://www.premiumtimesng.com/feed",
    homepage: "https://www.premiumtimesng.com",
  },
];

export const SOURCE_OPTIONS: Array<{ label: string; value: SourceSlug }> = [
  { label: "Duka", value: "all" },
  ...RSS_FEEDS.map((feed) => ({ label: feed.name, value: feed.slug })),
];

const KEYWORDS: Array<{ words: string[]; label: string }> = [
  { words: ["polit", "govern", "election", "president", "senate"], label: "Siyasa" },
  { words: ["market", "econom", "bank", "trade", "naira", "business"], label: "Kasuwanci" },
  { words: ["health", "hospital", "disease", "doctor", "clinic"], label: "Lafiya" },
  { words: ["school", "education", "university", "student", "exam"], label: "Ilimi" },
  { words: ["sport", "football", "super eagles", "afcon", "match"], label: "Wasanni" },
  { words: ["world", "global", "international", "africa", "europe"], label: "Duniya" },
  { words: ["north", "kano", "kaduna", "sokoto", "borno", "arewa"], label: "Arewa" },
];

export function inferCategoryLabel(text: string): string {
  const lower = text.toLowerCase();
  for (const rule of KEYWORDS) {
    if (rule.words.some((word) => lower.includes(word))) {
      return rule.label;
    }
  }
  return "Labarai";
}

export function isValidSourceSlug(source: string | null): source is SourceSlug {
  if (!source) return false;
  return source === "all" || RSS_FEEDS.some((feed) => feed.slug === source);
}
