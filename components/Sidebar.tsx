"use client";

import Link from "next/link";
import type { NewsArticle } from "@/types/news";

const WEATHER = [
  { city: "Kano", temp: "33°C", condition: "Sunny" },
  { city: "Abuja", temp: "30°C", condition: "Cloudy" },
  { city: "Kaduna", temp: "31°C", condition: "Clear" },
  { city: "Sokoto", temp: "36°C", condition: "Dry" },
];

const PRAYER_TIMES = [
  { name: "Fajr", time: "05:02" },
  { name: "Zuhr", time: "12:31" },
  { name: "Asr", time: "15:47" },
  { name: "Maghrib", time: "18:46" },
  { name: "Isha", time: "20:03" },
];

export function Sidebar({ articles }: { articles: NewsArticle[] }) {
  return (
    <aside className="space-y-6">
      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <h3 className="font-headline text-xl text-[#0A4A2E]">Masu Tashe</h3>
        <ul className="mt-3 space-y-3">
          {articles.slice(0, 5).map((article) => (
            <li key={article.slug}>
              <Link href={`/article/${article.slug}`} className="text-sm text-[#1f3d2f] hover:underline">
                {article.headline}
              </Link>
            </li>
          ))}
        </ul>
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

      <section className="rounded-xl border border-[#0A4A2E]/25 bg-[#F5F0E8] p-4">
        <h3 className="font-headline text-xl text-[#0A4A2E]">Lokutan Sallah</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {PRAYER_TIMES.map((item) => (
            <li key={item.name} className="flex justify-between text-[#1f3d2f]">
              <span>{item.name}</span>
              <span>{item.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
