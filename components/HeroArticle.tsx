"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/language-context";
import { timeAgo } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";

export function HeroArticle({ article }: { article?: NewsArticle }) {
  const { language } = useLanguage();

  if (!article) return null;

  const headline = language === "en" && article.translation ? article.translation.headline : article.headline;
  const summary = language === "en" && article.translation ? article.translation.summary : article.summary;

  return (
    <article className="rounded-2xl border border-[#0A4A2E]/30 bg-[#F5F0E8] p-6 shadow">
      <p className="mb-3 inline-block rounded-full bg-[#C0392B] px-3 py-1 text-xs font-semibold text-white">
        Breaking News
      </p>
      <h2 className="font-headline text-3xl leading-tight text-[#0A4A2E] md:text-4xl">
        <Link href={`/article/${article.slug}`} className="hover:underline">
          {headline}
        </Link>
      </h2>
      <p className="mt-4 text-[#1f3d2f]">{summary}</p>
      <p className="mt-4 text-sm text-[#0A4A2E]/70">{timeAgo(article.timestamp)}</p>
    </article>
  );
}
