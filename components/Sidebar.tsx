"use client";

import Link from "next/link";
import { SOURCE_OPTIONS } from "@/lib/rssFeeds";
import type { NewsArticle, SourceSlug } from "@/types/news";

const WEATHER = [
  { city: "Kano", temp: "33°C", condition: "Mai rana" },
  { city: "Kaduna", temp: "31°C", condition: "Gajimare" },
  { city: "Sokoto", temp: "36°C", condition: "Zafi" },
  { city: "Maiduguri", temp: "34°C", condition: "Busasshe" },
];

interface SidebarProps {
  articles: NewsArticle[];
  source: SourceSlug;
  onSourceChange: (source: SourceSlug) => void;
}

export function Sidebar({ articles, source, onSourceChange }: SidebarProps) {
  return (
    <aside className="space-y-6">
      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <h3 className="font-headline text-xl text-[#0A4A2E]">Sanannu</h3>
        <ul className="mt-3 space-y-3">
          {articles.slice(0, 5).map((article) => (
            <li key={article.slug}>
              <Link href={`/article/${article.slug}`} className="text-sm text-[#1f3d2f] hover:underline">
                {article.hausaHeadline}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <h3 className="font-headline text-xl text-[#0A4A2E]">Tacewa ta tushe</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {SOURCE_OPTIONS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onSourceChange(item.value)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                source === item.value
                  ? "bg-[#0A4A2E] text-[#F5F0E8]"
                  : "border border-[#0A4A2E]/30 bg-white text-[#0A4A2E]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <h3 className="font-headline text-xl text-[#0A4A2E]">Yanayi</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {WEATHER.map((item) => (
            <li key={item.city} className="flex justify-between text-[#1f3d2f]">
              <span>{item.city}</span>
              <span>
                {item.temp} · {item.condition}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
