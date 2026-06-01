"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import useSWR from "swr";
import type { NewsArticle, Translation } from "@/types/news";

const SESSION_KEY = "labari-news-cache";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Fetch failed");
  return (await res.json()) as { articles: NewsArticle[] };
};

export function useNews() {
  const [localArticles, setLocalArticles] = useState<NewsArticle[] | null>(null);

  useEffect(() => {
    const cached = window.sessionStorage.getItem(SESSION_KEY);
    if (!cached) return;
    try {
      const parsed = JSON.parse(cached) as NewsArticle[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        setLocalArticles(parsed);
      }
    } catch {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  }, []);

  const { data, error, isLoading, mutate } = useSWR(
    "/api/news",
    fetcher,
    {
      revalidateOnFocus: false,
      fallbackData: localArticles ? { articles: localArticles } : undefined,
      dedupingInterval: 300_000,
    },
  );

  const articles = data?.articles ?? [];

  useEffect(() => {
    if (articles.length > 0) {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(articles));
    }
  }, [articles]);

  const fetchBreaking = useCallback(async () => {
    const res = await fetch("/api/news?breaking=1");
    if (!res.ok) return null;
    const payload = (await res.json()) as { articles: NewsArticle[] };
    const incoming = payload.articles[0];
    if (!incoming) return null;

    await mutate(
      (prev) => {
        const current = prev?.articles ?? [];
        const next = [incoming, ...current.filter((a) => a.slug !== incoming.slug)].slice(0, 15);
        return { articles: next };
      },
      false,
    );

    return incoming;
  }, [mutate]);

  const translate = useCallback(
    async (article: NewsArticle): Promise<Translation> => {
      if (article.translation) {
        return article.translation;
      }

      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(article),
      });

      if (!res.ok) {
        throw new Error("Translation failed");
      }

      const translation = (await res.json()) as Translation;

      await mutate(
        (prev) => {
          const current = prev?.articles ?? [];
          return {
            articles: current.map((item) =>
              item.slug === article.slug ? { ...item, translation } : item,
            ),
          };
        },
        false,
      );

      return translation;
    },
    [mutate],
  );

  const bySlug = useMemo(() => {
    const map = new Map<string, NewsArticle>();
    for (const article of articles) map.set(article.slug, article);
    return map;
  }, [articles]);

  return {
    articles,
    articleMap: bySlug,
    isLoading,
    error,
    fetchBreaking,
    translate,
    refresh: () => mutate(),
  };
}
