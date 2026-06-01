"use client";

import { useEffect, useMemo, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { BreakingTicker } from "@/components/BreakingTicker";
import { HeroArticle } from "@/components/HeroArticle";
import { LoadingGrid } from "@/components/LoadingGrid";
import { Sidebar } from "@/components/Sidebar";
import { useNews } from "@/hooks/useNews";

export default function HomePage() {
  const { articles, isLoading, error, fetchBreaking, translate } = useNews();
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter((article) => {
      const en = article.translation;
      return [
        article.headline,
        article.summary,
        article.body,
        en?.headline,
        en?.summary,
        en?.body,
      ]
        .filter(Boolean)
        .some((text) => text?.toLowerCase().includes(q));
    });
  }, [articles, search]);

  useEffect(() => {
    const interval = window.setInterval(async () => {
      const incoming = await fetchBreaking();
      if (incoming) {
        setToast(`Labari Sabon! ${incoming.headline}`);
      }
    }, 300_000);

    return () => window.clearInterval(interval);
  }, [fetchBreaking]);

  useEffect(() => {
    if (!articles.length) return;

    const missing = articles.filter((item) => !item.translation).slice(0, 3);
    void Promise.all(missing.map((item) => translate(item).catch(() => null)));
  }, [articles, translate]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <div className="space-y-6">
      <BreakingTicker items={articles} />

      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <label className="mb-2 block text-sm font-medium text-[#0A4A2E]" htmlFor="search-news">
          Nemo labari... / Search news...
        </label>
        <input
          id="search-news"
          aria-label="Nemo labari ko bincika labarai"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Nemo labari..."
          className="w-full rounded-md border border-[#0A4A2E]/25 bg-white px-3 py-2 text-sm outline-none ring-[#D4A017] focus:ring-2"
        />
      </section>

      {error ? (
        <p className="rounded-lg bg-[#C0392B] p-4 text-white">Haɗin yanar-gizo ya ƙare</p>
      ) : null}

      <HeroArticle article={filtered[0]} />

      {isLoading && filtered.length === 0 ? (
        <LoadingGrid />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.slice(1).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </section>
          <Sidebar articles={filtered} />
        </div>
      )}

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 rounded-lg bg-[#0A4A2E] px-4 py-3 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
