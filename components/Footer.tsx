import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#0A4A2E]/20 bg-[#0A4A2E] text-[#F5F0E8]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        <section>
          <h3 className="font-headline text-2xl text-[#D4A017]">Labari</h3>
          <p className="mt-2 text-sm">
            Labari dandali ne na sahihan labarai ga al&apos;ummar Hausa/Fulani na Arewacin Najeriya.
          </p>
        </section>

        <section>
          <h4 className="font-semibold">Kewayawa</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li><Link href="/">Shafi na Gida</Link></li>
            <li><Link href="/category/arewa">Arewa</Link></li>
            <li><Link href="/category/duniya">Duniya</Link></li>
            <li><Link href="/category/wasanni">Wasanni</Link></li>
          </ul>
        </section>

        <section>
          <h4 className="font-semibold">Sada Zumunta</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
