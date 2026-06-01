"use client";

import { useMemo } from "react";
import useSWR from "swr";
import type { NewsArticle, NewsResponse } from "@/types/news";

const fetcher = async (url: string): Promise<NewsResponse> => {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Fetch failed");
  return (await response.json()) as NewsResponse;
};

export function useNews() {
  const { data, error, isLoading, mutate } = useSWR<NewsResponse>("/api/news", fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60_000,
  });

  const articles = data?.articles ?? [];

  const articleMap = useMemo(() => {
    const map = new Map<string, NewsArticle>();
    for (const article of articles) {
      map.set(article.slug, article);
    }
    return map;
  }, [articles]);

  const hydrateEnglish = async (article: NewsArticle) => {
    if (article.originalLanguage === "en") {
      return {
        headline: article.englishHeadline ?? article.originalHeadline,
        summary: article.englishSummary ?? article.originalSummary,
      };
    }

    if (article.englishHeadline && article.englishSummary) {
      return {
        headline: article.englishHeadline,
        summary: article.englishSummary,
      };
    }

    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        headline: article.hausaHeadline,
        summary: article.hausaSummary,
      }),
    });

    if (!response.ok) {
      throw new Error("Translation failed");
    }

    const translated = (await response.json()) as { headline: string; summary: string };

    await mutate(
      (current) => {
        if (!current) return current;
        return {
          ...current,
          articles: current.articles.map((item) =>
            item.slug === article.slug
              ? {
                  ...item,
                  englishHeadline: translated.headline,
                  englishSummary: translated.summary,
                }
              : item,
          ),
        };
      },
      false,
    );

    return translated;
  };

  return {
    articles,
    articleMap,
    fetchedAt: data?.fetchedAt,
    isLoading,
    error,
    refresh: () => mutate(),
    hydrateEnglish,
  };
}
