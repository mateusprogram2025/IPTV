import React from "react";
import Link from "next/link";
import { BRAND, WHATSAPP, waLink, WA_MESSAGES } from "@/lib/config";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-ink/80">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Logo className="h-8" />
            <p className="mt-3 text-sm text-gray">{BRAND.tagline}</p>
            <p className="mt-2 text-xs text-gray/70">WhatsApp: {WHATSAPP.number}</p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold text-white">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray">
              <li><a href="/#inicio" className="hover:text-white">Início</a></li>
              <li><a href="/#servico" className="hover:text-white">Conheça o serviço</a></li>
              <li><a href="/#aplicativos" className="hover:text-white">Aplicativos</a></li>
              <li><a href="/#planos" className="hover:text-white">Planos</a></li>
              <li><a href="/#faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold text-white">Institucional</h4>
            <ul className="space-y-2 text-sm text-gray">
              <li><Link href="/termos" className="hover:text-white">Termos de Uso</Link></li>
              <li><Link href="/privacidade" className="hover:text-white">Política de Privacidade</Link></li>
              <li><Link href="/cancelamento" className="hover:text-white">Política de Cancelamento</Link></li>
              <li><Link href="/reembolso" className="hover:text-white">Política de Reembolso</Link></li>
              <li><Link href="/sobre" className="hover:text-white">Sobre</Link></li>
              <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-bold text-white">Contato</h4>
            <a
              href={waLink(WA_MESSAGES.support)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-red px-5 py-2 text-sm font-bold text-white hover:bg-red-neon"
            >
              Falar no WhatsApp
            </a>
            <a
              href="https://www.instagram.com/revendedor.iptv?utm_source=qr&dmpr=MWtpOWU3NDl3MXZsNg=="
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-bold text-white transition hover:border-red/50"
            >
              Instagram
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-gray/70">
          IPTV PLAY BRASIL — Seu entretenimento, seu jeito. © {BRAND.year}
        </div>
      </div>
    </footer>
  );
}
