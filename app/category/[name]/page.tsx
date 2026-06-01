"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useParams } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { LoadingGrid } from "@/components/LoadingGrid";
import { useNews } from "@/hooks/useNews";

function normalize(value: string) {
  return value.toLowerCase().replace(/-/g, " ").trim();
}

export default function CategoryPage() {
  const params = useParams<{ name: string }>();
  const { articles, isLoading } = useNews();

  const category = normalize(params.name);
  const filtered = useMemo(
    () => articles.filter((article) => normalize(article.categoryLabelHa) === category),
    [articles, category],
  );

  if (!isLoading && filtered.length === 0) {
    return (
      <section className="rounded-xl border border-[#0A4A2E]/20 bg-[#F5F0E8] p-6">
        <p>Ba a samu wannan rukuni ba.</p>
        <Link href="/" className="mt-4 inline-block text-[#0A4A2E] underline">
          Komawa gida
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="font-headline text-4xl capitalize text-[#0A4A2E]">Rukuni: {params.name}</h1>
      {isLoading && filtered.length === 0 ? (
        <LoadingGrid />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}
