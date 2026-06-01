"use client";

import Link from "next/link";
import { useMemo } from "react";
import { timeAgo } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";
import type { NewsArticle } from "@/types/news";

export function ArticleCard({ article }: { article: NewsArticle }) {
  const { language } = useLanguage();

  const content = useMemo(() => {
    if (language === "en" && article.translation) {
      return article.translation;
    }
    return {
      headline: article.headline,
      summary: article.summary,
    };
  }, [article, language]);

  return (
    <article className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4 shadow-sm">
      <p className="mb-2 inline-flex rounded-full bg-[#D4A017]/20 px-3 py-1 text-xs font-semibold text-[#0A4A2E]">
        {article.category}
      </p>
      <h3 className="font-headline text-xl leading-snug text-[#0A4A2E]">
        <Link href={`/article/${article.slug}`} className="hover:underline">
          {content.headline}
        </Link>
      </h3>
      <p className="mt-3 text-sm text-[#1f3d2f]">{content.summary}</p>
      <p className="mt-4 text-xs text-[#0A4A2E]/70">{timeAgo(article.timestamp)}</p>
    </article>
  );
}
