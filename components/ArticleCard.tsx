"use client";

import Link from "next/link";
import { SourceBadge } from "@/components/SourceBadge";
import { useLanguage } from "@/contexts/language-context";
import { timeAgo } from "@/lib/utils";
import type { NewsArticle } from "@/types/news";

export function ArticleCard({ article }: { article: NewsArticle }) {
  const { language } = useLanguage();

  const headline = language === "en" ? article.englishHeadline ?? article.originalHeadline : article.hausaHeadline;
  const summary = language === "en" ? article.englishSummary ?? article.originalSummary : article.hausaSummary;

  return (
    <article className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="inline-flex rounded-full bg-[#D4A017]/20 px-3 py-1 text-xs font-semibold text-[#0A4A2E]">
          {article.categoryLabelHa}
        </p>
        <SourceBadge article={article} />
      </div>

      <h3 className="font-headline text-xl leading-snug text-[#0A4A2E]">
        <Link href={`/article/${article.slug}`} className="hover:underline">
          {headline}
        </Link>
      </h3>
      <p className="mt-3 text-sm text-[#1f3d2f]">{summary}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-[#0A4A2E]/70">
        <span>{timeAgo(article.publishedAt)}</span>
        <span>{article.readingTimeLabelHa}</span>
      </div>
    </article>
  );
}
