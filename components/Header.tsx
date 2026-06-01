"use client";

import Link from "next/link";
import { format } from "date-fns";
import { LanguageToggle } from "@/components/LanguageToggle";

export function Header() {
  const today = format(new Date(), "EEEE, d MMMM yyyy");

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4A017]/40 bg-[#0A4A2E] text-[#F5F0E8]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="font-headline text-3xl tracking-wide text-[#D4A017]">
            LABARI
          </Link>
          <p className="text-sm opacity-90">لبری · Jaridar Arewa Mai Sahihanci</p>
        </div>

        <nav className="flex flex-wrap gap-4 text-sm" aria-label="Babban kewayawa / Main navigation">
          <Link href="/category/siyasa" className="hover:text-[#D4A017]">Siyasa</Link>
          <Link href="/category/kasuwanci" className="hover:text-[#D4A017]">Kasuwanci</Link>
          <Link href="/category/lafiya" className="hover:text-[#D4A017]">Lafiya</Link>
          <Link href="/category/ilimi" className="hover:text-[#D4A017]">Ilimi</Link>
          <Link href="/category/wasanni" className="hover:text-[#D4A017]">Wasanni</Link>
          <Link href="/category/duniya" className="hover:text-[#D4A017]">Duniya</Link>
          <Link href="/category/arewa" className="hover:text-[#D4A017]">Arewa</Link>
        </nav>

        <div className="space-y-2">
          <p className="text-xs">{today}</p>
          <p className="text-xs">Sallah na gaba: Zuhr 12:31</p>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
