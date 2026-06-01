"use client";

import Link from "next/link";
import { SourceBadge } from "@/components/SourceBadge";
import { useLanguage } from "@/contexts/language-context";
import { timeAgo } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";

export function HeroArticle({ article }: { article?: NewsArticle }) {
  const { language } = useLanguage();
  if (!article) return null;

  const headline = language === "en" ? article.englishHeadline ?? article.originalHeadline : article.hausaHeadline;
  const summary = language === "en" ? article.englishSummary ?? article.originalSummary : article.hausaSummary;

  return (
    <article className="rounded-2xl border border-[#0A4A2E]/30 bg-[#F5F0E8] p-6 shadow">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="inline-block rounded-full bg-[#C0392B] px-3 py-1 text-xs font-semibold text-white">
          Babban Labari
        </p>
        <SourceBadge article={article} />
      </div>
      <h2 className="font-headline text-3xl leading-tight text-[#0A4A2E] md:text-4xl">
        <Link href={`/article/${article.slug}`} className="hover:underline">
          {headline}
        </Link>
      </h2>
      <p className="mt-4 text-[#1f3d2f]">{summary}</p>
      <div className="mt-4 flex items-center justify-between text-sm text-[#0A4A2E]/70">
        <p>{timeAgo(article.publishedAt)}</p>
        <p>{article.readingTimeLabelHa}</p>
      </div>
    </article>
  );
}
