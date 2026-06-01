"use client";

import Link from "next/link";
import { LanguageToggle } from "@/components/LanguageToggle";
import { PrayerTimes } from "@/components/PrayerTimes";

const NAV_ITEMS = [
  { href: "/", label: "Gida" },
  { href: "/?source=bbc-hausa", label: "BBC Hausa" },
  { href: "/?source=dw-hausa", label: "DW Hausa" },
  { href: "/?source=daily-trust", label: "Daily Trust" },
  { href: "/?source=premium-times", label: "Premium Times" },
];

export function Header() {
  const date = new Intl.DateTimeFormat("ha", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4A017]/40 bg-[#0A4A2E] text-[#F5F0E8] shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/" className="font-headline text-3xl tracking-wide text-[#D4A017]">
              LABARI
            </Link>
            <p className="text-xs">لبری · Jaridar Sahihin Labarai</p>
          </div>
          <div className="space-y-2 text-right">
            <p className="text-xs">{date}</p>
            <LanguageToggle />
          </div>
        </div>

        <PrayerTimes />

        <nav className="flex flex-wrap gap-4 text-sm" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href + item.label} href={item.href} className="hover:text-[#D4A017]">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
