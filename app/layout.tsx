import type { Metadata } from "next";
import { DM_Sans, Noto_Sans, Playfair_Display } from "next/font/google";
import { Providers } from "@/app/providers";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-headline" });
const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-body" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-ui" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://labari.vercel.app";

export const metadata: Metadata = {
  title: "Labari | Jaridar Hausa ta Najeriya",
  description: "Sahihan labarai daga BBC Hausa, VOA Hausa, DW Hausa, Daily Trust da Premium Times.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Labari | Jaridar Hausa ta Najeriya",
    description: "Dandali na tattara sahihan labarai tare da fassarar Hausa mai dacewa da Arewa.",
    url: siteUrl,
    siteName: "Labari",
    locale: "ha_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Labari",
    description: "Sahihan labarai cikin Hausa ga Arewacin Najeriya.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ha">
      <body className={`${playfair.variable} ${notoSans.variable} ${dmSans.variable} min-h-screen bg-[#F5F0E8]`}>
        <Providers>
          <Header />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
