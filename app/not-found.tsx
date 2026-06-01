import Link from "next/link";

export default function NotFound() {
  return (
    <section className="rounded-xl border border-[#0A4A2E]/20 bg-[#F5F0E8] p-6">
      <h1 className="font-headline text-3xl text-[#0A4A2E]">Ba a samu shafin ba</h1>
      <p className="mt-2">Wannan shafin baya nan ko an canza adireshinsa.</p>
      <Link href="/" className="mt-4 inline-block text-[#0A4A2E] underline">
        Komawa gida
      </Link>
    </section>
  );
}
