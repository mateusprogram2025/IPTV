import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionConfig } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "IPTV Play Brasil — Seu entretenimento, seu jeito",
    template: "%s | IPTV Play Brasil",
  },
  description:
    "Conheça o IPTV Play Brasil, consulte as informações do serviço e fale com a equipe pelos canais oficiais.",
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
        <a href="#main-content" className="skip-to-content">Pular para o conteúdo</a>
        <MotionConfig reducedMotion="user">
          <Header />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionConfig>
      </body>
    </html>
  );
}
