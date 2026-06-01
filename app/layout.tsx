import type { Metadata } from "next";
import { Providers } from "@/app/providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Labari | Jaridar Hausa ta Najeriya",
  description:
    "Labari dandali ne na sahihan labarai a Hausa/Fulani tare da fassarar Turanci ga al'ummar Arewa.",
  openGraph: {
    title: "Labari | Jaridar Hausa ta Najeriya",
    description:
      "Sahihan labarai na Siyasa, Kasuwanci, Lafiya, Ilimi, Wasanni, Duniya da Arewa.",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Labari",
    locale: "ha_NG",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ha">
      <body>
        <Providers>
          <Header />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
