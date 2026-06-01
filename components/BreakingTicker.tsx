"use client";

import Link from "next/link";
import type { NewsArticle } from "@/types/news";

export function BreakingTicker({ items }: { items: NewsArticle[] }) {
  const headlines = items.slice(0, 5);

  return (
    <section className="bg-[#C0392B] text-white" aria-label="Labaran gaggawa / Breaking news ticker">
      <div className="mx-auto flex max-w-7xl overflow-hidden px-4 py-2">
        <p className="mr-4 shrink-0 font-semibold uppercase tracking-wide">Gaggawa</p>
        <div className="marquee min-w-0">
          <div className="marquee-track">
            {[...headlines, ...headlines].map((article, index) => (
              <Link
                key={`${article.slug}-${index}`}
                href={`/article/${article.slug}`}
                className="mr-10 whitespace-nowrap hover:underline"
              >
                {article.headline}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
