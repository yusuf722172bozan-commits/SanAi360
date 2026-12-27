import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PageTransition } from "@/components/page-transition";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SanAİ360 | Aracınız servisteyken hayatınız durmasın",
    template: "%s | SanAİ360",
  },
  description:
    "Aracınız için servis ve tamamlayıcı hizmet kategorilerini keşfedin, teklifleri karşılaştırın ve servis sürecini tek bir dijital deneyimde takip edin.",
  openGraph: {
    title: "SanAİ360 | Aracınız servisteyken hayatınız durmasın",
    description:
      "Otomotiv hizmetlerini daha anlaşılır, şeffaf ve kolay bir deneyimde bir araya getirmeyi hedefleyen platform.",
    siteName: "SanAİ360",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${manrope.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] bg-cyan-300 px-4 py-3 text-sm font-semibold text-[#061018] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Ana içeriğe geç
        </a>
        <Header />
        <main id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
