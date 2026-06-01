import { NextRequest, NextResponse } from "next/server";
import { generateBreakingNews, generateNewsBatch } from "@/lib/newsGenerator";
import type { NewsArticle } from "@/types/news";

const FIVE_MINUTES = 5 * 60 * 1000;

let cache: { timestamp: number; articles: NewsArticle[] } | null = null;
let lastRequestAt = 0;

export async function GET(request: NextRequest) {
  try {
    const now = Date.now();
    const breaking = request.nextUrl.searchParams.get("breaking") === "1";

    if (breaking) {
      const article = await generateBreakingNews();
      if (cache) {
        cache = {
          timestamp: now,
          articles: [article, ...cache.articles].slice(0, 15),
        };
      }
      return NextResponse.json({ articles: [article] });
    }

    if (cache && now - cache.timestamp < FIVE_MINUTES) {
      return NextResponse.json({ articles: cache.articles });
    }

    if (now - lastRequestAt < 10_000 && cache) {
      return NextResponse.json({ articles: cache.articles });
    }

    lastRequestAt = now;
    const articles = await generateNewsBatch(10);
    cache = { timestamp: now, articles };

    return NextResponse.json({ articles });
  } catch {
    return NextResponse.json(
      { error: "Haɗin yanar-gizo ya ƙare" },
      { status: 500 },
    );
  }
}
