import { NextRequest, NextResponse } from "next/server";
import { translateArticleToEnglish } from "@/lib/translator";
import type { NewsArticle, Translation } from "@/types/news";

const translationCache = new Map<string, Translation>();

export async function POST(request: NextRequest) {
  try {
    const article = (await request.json()) as NewsArticle;
    if (!article?.slug || !article?.headline || !article?.body) {
      return NextResponse.json({ error: "Invalid article" }, { status: 400 });
    }

    const cached = translationCache.get(article.slug);
    if (cached) {
      return NextResponse.json(cached);
    }

    const translation = await translateArticleToEnglish(article);
    translationCache.set(article.slug, translation);

    return NextResponse.json(translation);
  } catch {
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}
