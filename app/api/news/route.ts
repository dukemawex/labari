import Parser from "rss-parser";
import { NextResponse } from "next/server";
import { RSS_FEEDS } from "@/lib/rssFeeds";
import { translateEnglishSnippetToHausa } from "@/lib/translator";
import type { NewsArticle } from "@/types/news";

export const revalidate = 900;
export const runtime = "nodejs";

type RssItem = {
  guid?: string;
  id?: string;
  title?: string;
  contentSnippet?: string;
  content?: string;
  summary?: string;
  link?: string;
  pubDate?: string;
  isoDate?: string;
};

const parser = new Parser();

function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[^\w\s-]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 90);
}

function stripHtml(value: string) {
  return value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function toIsoDate(value?: string) {
  if (!value) return new Date().toISOString();
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? new Date().toISOString() : date.toISOString();
}

async function parseFeed(url: string) {
  const response = await fetch(url, {
    next: { revalidate: 900 },
    headers: {
      "User-Agent": "LabariNewsBot/1.0 (+https://labari.vercel.app)",
    },
  });

  if (!response.ok) {
    throw new Error(`Feed request failed with ${response.status}`);
  }

  const xml = await response.text();
  return parser.parseString(xml);
}

async function fetchRssArticles(): Promise<NewsArticle[]> {
  const all: NewsArticle[] = [];

  for (const feed of RSS_FEEDS) {
    try {
      const parsed = await parseFeed(feed.feedUrl);
      const articles = await Promise.all(
        (parsed.items as RssItem[])
          .slice(0, 8)
          .map(async (item, index): Promise<NewsArticle | null> => {
            if (!item.link || !item.title) return null;

            const plainSummary = stripHtml(item.contentSnippet || item.summary || item.content || "");
            const trimmedSummary = plainSummary.slice(0, 380);
            const publishedAt = toIsoDate(item.isoDate || item.pubDate);
            const baseId = item.guid || item.id || item.link;
            const id = `${feed.slug}:${baseId}`;
            const slug = `${slugify(item.title)}-${slugify(baseId).slice(0, 14) || index}`;

            if (feed.language === "ha") {
              return {
                id,
                slug,
                link: item.link,
                source: feed.name,
                sourceSlug: feed.slug,
                sourceHomepage: feed.homepage,
                originalLanguage: "ha",
                publishedAt,
                categoryLabelHa: "Labarai",
                readingTimeLabelHa: `Karatu: kimanin minti ${Math.max(
                  1,
                  Math.ceil(trimmedSummary.split(/\s+/).filter(Boolean).length / 180),
                )}`,
                originalHeadline: item.title,
                originalSummary: trimmedSummary,
                hausaHeadline: item.title,
                hausaSummary: trimmedSummary,
                aiTranslated: false,
                aiLocalized: false,
              };
            }

            const localized = await translateEnglishSnippetToHausa({
              headline: item.title,
              summary: trimmedSummary,
            });

            return {
              id,
              slug,
              link: item.link,
              source: feed.name,
              sourceSlug: feed.slug,
              sourceHomepage: feed.homepage,
              originalLanguage: "en",
              publishedAt,
              categoryLabelHa: localized.categoryLabelHa,
              readingTimeLabelHa: localized.readingTimeLabelHa,
              originalHeadline: item.title,
              originalSummary: trimmedSummary,
              hausaHeadline: localized.headline,
              hausaSummary: localized.summary,
              englishHeadline: item.title,
              englishSummary: trimmedSummary,
              aiTranslated: true,
              aiLocalized: true,
            };
          }),
      );

      all.push(...articles.filter((article): article is NewsArticle => article !== null));
    } catch (error) {
      console.error(`Failed to fetch ${feed.name}`, error);
    }
  }

  return all;
}

async function fetchOptionalApiArticles(): Promise<NewsArticle[]> {
  const gnewsKey = process.env.GNEWS_API_KEY;
  const newsDataKey = process.env.NEWSDATA_API_KEY;
  if (!gnewsKey && !newsDataKey) return [];

  // Optional enhancement only; keep production stable if third-party limits hit.
  return [];
}

export async function GET() {
  try {
    const [rssArticles, apiArticles] = await Promise.all([
      fetchRssArticles(),
      fetchOptionalApiArticles(),
    ]);

    const articles = [...rssArticles, ...apiArticles]
      .sort((a, b) => new Date(b.publishedAt).valueOf() - new Date(a.publishedAt).valueOf())
      .slice(0, 40);

    return NextResponse.json(
      {
        articles,
        fetchedAt: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "s-maxage=900, stale-while-revalidate=300",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Haɗin yanar-gizo ya ƙare", articles: [], fetchedAt: new Date().toISOString() },
      { status: 500 },
    );
  }
}
