import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", weight: ["500","600","700"], display: "swap" });

export const metadata: Metadata = {
  title: "IPTV Play Brasil — Seu entretenimento, seu jeito",
  description:
    "Filmes, séries e canais ao vivo em uma experiência prática, com planos que cabem no seu bolso. Contrate pelo WhatsApp.",
  openGraph: {
    title: "IPTV Play Brasil",
    description: "Seu entretenimento, seu jeito.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${display.variable}`}>
      <body className="antialiased">
        <MotionConfig reducedMotion="user">
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionConfig>
      </body>
    </html>
  );
}