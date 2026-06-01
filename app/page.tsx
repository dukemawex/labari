"use client";

import { useEffect, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { BreakingTicker } from "@/components/BreakingTicker";
import { HeroArticle } from "@/components/HeroArticle";
import { LoadingGrid } from "@/components/LoadingGrid";
import { Sidebar } from "@/components/Sidebar";
import { useLanguage } from "@/contexts/language-context";
import { useNews } from "@/hooks/useNews";
import { isValidSourceSlug } from "@/lib/rssFeeds";
import type { SourceSlug } from "@/types/news";

function parseSource(value: string | null): SourceSlug {
  if (isValidSourceSlug(value)) {
    return value;
  }
  return "all";
}

export default function HomePage() {
  const { language } = useLanguage();
  const { articles, isLoading, error, hydrateEnglish } = useNews();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const selectedSource = parseSource(searchParams.get("source"));

  const filtered = useMemo(() => {
    if (selectedSource === "all") return articles;
    return articles.filter((article) => article.sourceSlug === selectedSource);
  }, [articles, selectedSource]);

  useEffect(() => {
    if (language !== "en") return;
    const candidates = filtered
      .filter(
        (article) =>
          article.originalLanguage === "ha" && (!article.englishHeadline || !article.englishSummary),
      )
      .slice(0, 3);

    void Promise.all(candidates.map((item) => hydrateEnglish(item).catch(() => null)));
  }, [filtered, hydrateEnglish, language]);

  const setSource = (source: SourceSlug) => {
    const params = new URLSearchParams(searchParams.toString());
    if (source === "all") {
      params.delete("source");
    } else {
      params.set("source", source);
    }

    const next = params.toString();
    router.replace(next ? `${pathname}?${next}` : pathname);
  };

  return (
    <div className="space-y-6">
      <BreakingTicker items={filtered} />

      {error ? (
        <p className="rounded-lg bg-[#C0392B] p-4 text-white">Haɗin yanar-gizo ya ƙare</p>
      ) : null}

      <HeroArticle article={filtered[0]} />

      {isLoading && filtered.length === 0 ? (
        <LoadingGrid />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(1, 9).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </section>
          <Sidebar articles={filtered} source={selectedSource} onSourceChange={setSource} />
        </div>
      )}
    </div>
  );
}
