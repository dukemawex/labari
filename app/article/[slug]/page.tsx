"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Head from "next/head";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/language-context";
import { useNews } from "@/hooks/useNews";
import { timeAgo } from "@/lib/utils";

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { articles, articleMap, hydrateEnglish } = useNews();

  const article = articleMap.get(params.slug);

  useEffect(() => {
    if (!article || language !== "en" || article.originalLanguage === "en") return;
    if (article.englishHeadline && article.englishSummary) return;
    void hydrateEnglish(article).catch(() => null);
  }, [article, hydrateEnglish, language]);

  const related = useMemo(() => {
    if (!article) return [];
    return articles
      .filter((item) => item.categoryLabelHa === article.categoryLabelHa && item.slug !== article.slug)
      .slice(0, 4);
  }, [article, articles]);

  if (!article) {
    return (
      <section className="rounded-xl border border-[#0A4A2E]/20 bg-[#F5F0E8] p-6">
        <p>Ba a samu wannan labarin ba.</p>
        <Link href="/" className="mt-4 inline-block text-[#0A4A2E] underline">
          Komawa gida
        </Link>
      </section>
    );
  }

  const headline = language === "en" ? article.englishHeadline ?? article.originalHeadline : article.hausaHeadline;
  const summary = language === "en" ? article.englishSummary ?? article.originalSummary : article.hausaSummary;

  return (
    <article className="space-y-8">
      <Head>
        <title>{headline} | Labari</title>
        <meta name="description" content={summary} />
        <meta property="og:title" content={headline} />
        <meta property="og:description" content={summary} />
        <meta property="og:locale" content="ha_NG" />
        <link rel="canonical" href={article.link} />
      </Head>
      <header className="rounded-2xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-[#D4A017]/20 px-2 py-1 font-semibold text-[#0A4A2E]">
            {article.categoryLabelHa}
          </span>
          <span className="rounded-full border border-[#0A4A2E]/30 px-2 py-1 font-semibold text-[#0A4A2E]">
            {article.source}
          </span>
          {article.aiTranslated ? (
            <span className="rounded-full bg-[#D4A017]/20 px-2 py-1 font-semibold text-[#0A4A2E]">
              Fassara ta AI
            </span>
          ) : null}
        </div>

        <h1 className="font-headline text-4xl text-[#0A4A2E]">{headline}</h1>
        <p className="mt-3 text-[#1f3d2f]">{summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#0A4A2E]/80">
          <span>{timeAgo(article.publishedAt)}</span>
          <span>{article.readingTimeLabelHa}</span>
          <a href={article.link} target="_blank" rel="noopener noreferrer" className="underline">
            Asali: {article.source}
          </a>
        </div>
      </header>

      <section className="rounded-2xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-6">
        <h2 className="font-headline text-2xl text-[#0A4A2E]">Takaitaccen bayani</h2>
        <p className="mt-4 font-body leading-8 text-[#173a2b]">{summary}</p>
        <p className="mt-6 text-[#173a2b]">
          Ci gaba da karanta a {article.source} ta hanyar mahaɗin asali.
        </p>

        <div className="mt-6">
          <Button asChild>
            <a href={article.link} target="_blank" rel="noopener noreferrer">
              Karanta Asali
            </a>
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-headline text-2xl text-[#0A4A2E]">Labarai masu alaƙa</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {related.map((item) => (
            <Link
              key={item.id}
              href={`/article/${item.slug}`}
              className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4 text-[#0A4A2E] hover:underline"
            >
              {item.hausaHeadline}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
