import Link from "next/link";

const SOURCES = [
  { label: "BBC Hausa", href: "https://www.bbc.com/hausa" },
  { label: "VOA Hausa", href: "https://www.voahausa.com" },
  { label: "DW Hausa", href: "https://www.dw.com/ha" },
  { label: "Daily Trust", href: "https://dailytrust.com" },
  { label: "Premium Times", href: "https://www.premiumtimesng.com" },
];

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#0A4A2E]/20 bg-[#0A4A2E] text-[#F5F0E8]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <section>
          <h3 className="font-headline text-2xl text-[#D4A017]">Labari</h3>
          <p className="mt-2 text-sm">
            Labari dandali ne na tattara sahihan labarai na RSS tare da fassarar AI don masu karatu na
            Arewacin Najeriya.
          </p>
        </section>

        <section>
          <h4 className="font-semibold">Kewayawa</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <Link href="/">Shafi na Gida</Link>
            </li>
            <li>
              <Link href="/?source=all">Duka Labarai</Link>
            </li>
            <li>
              <Link href="/?source=bbc-hausa">BBC Hausa</Link>
            </li>
            <li>
              <Link href="/?source=premium-times">Premium Times</Link>
            </li>
          </ul>
        </section>

        <section>
          <h4 className="font-semibold">Asalin Labarai</h4>
          <ul className="mt-2 space-y-2 text-sm">
            {SOURCES.map((source) => (
              <li key={source.label}>
                <a href={source.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </footer>
  );
}
