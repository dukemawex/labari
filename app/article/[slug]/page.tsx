"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/language-context";
import { useNews } from "@/hooks/useNews";
import { estimateReadingTime, timeAgo } from "@/lib/utils";

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { language } = useLanguage();
  const { articles, articleMap, translate } = useNews();

  const article = articleMap.get(params.slug);

  const related = useMemo(() => {
    if (!article) return [];
    return articles
      .filter((item) => item.category === article.category && item.slug !== article.slug)
      .slice(0, 3);
  }, [article, articles]);

  const showEnglish = language === "en" || language === "both";
  const showHausa = language === "ha" || language === "both";
  const translation = article?.translation;

  useEffect(() => {
    if (!article || !showEnglish || translation) return;
    void translate(article).catch(() => null);
  }, [article, showEnglish, translate, translation]);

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

  const readTime = estimateReadingTime(article.body);

  const share = async () => {
    const shareData = {
      title: article.headline,
      text: article.summary,
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(window.location.href);
  };

  return (
    <article className="space-y-8">
      <header className="rounded-2xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-6">
        <p className="mb-2 text-sm font-semibold text-[#0A4A2E]">{article.category}</p>
        <h1 className="font-headline text-4xl text-[#0A4A2E]">{article.headline}</h1>
        <p className="mt-3 text-[#1f3d2f]">{article.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[#0A4A2E]/80">
          <span>{timeAgo(article.timestamp)}</span>
          <span>Karatu: minti {readTime}</span>
          <Button variant="secondary" size="sm" onClick={share} aria-label="Raba labarin">
            Share
          </Button>
        </div>
      </header>

      <section className="rounded-2xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-6">
        {showHausa ? (
          <div className="space-y-4">
            <h2 className="font-headline text-2xl text-[#0A4A2E]">Hausa</h2>
            {article.body.split("\n\n").map((paragraph, i) => (
              <p key={`ha-${i}`} className="font-body leading-8 text-[#173a2b]">
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        {showEnglish ? (
          <div className="mt-8 space-y-4 border-t border-[#0A4A2E]/20 pt-6">
            <h2 className="font-headline text-2xl text-[#0A4A2E]">English</h2>
            {translation ? (
              translation.body.split("\n\n").map((paragraph, i) => (
                <p key={`en-${i}`} className="leading-8 text-[#173a2b]">
                  {paragraph}
                </p>
              ))
            ) : (
              <p>Translating...</p>
            )}
          </div>
        ) : null}
      </section>

      <section className="space-y-4">
        <h3 className="font-headline text-2xl text-[#0A4A2E]">Labarai masu alaƙa</h3>
        <div className="grid gap-4 md:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/article/${item.slug}`}
              className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4 text-[#0A4A2E] hover:underline"
            >
              {item.headline}
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
