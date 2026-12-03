import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BRAND, WHATSAPP, waLink, WA_MESSAGES } from "@/lib/config";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-white/10 bg-[#07080d]/95">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/35 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-14">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_0.9fr] lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="h-9" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/45">
              {BRAND.tagline} Conheça as informações do serviço e fale com nossa equipe pelos canais oficiais.
            </p>
            <p className="mt-4 text-xs text-white/35">WhatsApp: {WHATSAPP.number}</p>
          </div>

          <div>
            <h4 className="mb-4 text-[10px] font-extrabold tracking-[0.2em] text-white">NAVEGAÇÃO</h4>
            <ul className="space-y-3 text-sm text-white/45">
              <li><a href="/#inicio" className="transition hover:text-white">Início</a></li>
              <li><a href="/#servico" className="transition hover:text-white">Conheça o serviço</a></li>
              <li><a href="/#aplicativos" className="transition hover:text-white">Aplicativos</a></li>
              <li><a href="/#planos" className="transition hover:text-white">Planos</a></li>
              <li><a href="/#faq" className="transition hover:text-white">Perguntas frequentes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[10px] font-extrabold tracking-[0.2em] text-white">INFORMAÇÕES</h4>
            <ul className="space-y-3 text-sm text-white/45">
              <li><Link href="/termos" className="transition hover:text-white">Termos de Uso</Link></li>
              <li><Link href="/privacidade" className="transition hover:text-white">Privacidade</Link></li>
              <li><Link href="/cancelamento" className="transition hover:text-white">Cancelamento</Link></li>
              <li><Link href="/reembolso" className="transition hover:text-white">Reembolso</Link></li>
              <li><Link href="/sobre" className="transition hover:text-white">Sobre</Link></li>
              <li><Link href="/contato" className="transition hover:text-white">Contato</Link></li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red/10 text-red-neon">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h4 className="font-display text-base font-bold text-white">Precisa de ajuda?</h4>
            <p className="mt-2 text-xs leading-5 text-white/45">Nossa equipe pode orientar você pelos canais oficiais.</p>
            <a href={waLink(WA_MESSAGES.support)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-red-neon transition hover:text-white">
              FALAR NO WHATSAPP
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href="https://www.instagram.com/revendedor.iptv?utm_source=qr&dmpr=MWtpOWU3NDl3MXZsNg==" target="_blank" rel="noopener noreferrer" className="mt-3 block text-xs text-white/40 transition hover:text-white">
              Instagram @revendedor.iptv
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-center text-[10px] text-white/30 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <span>IPTV PLAY BRASIL — Seu entretenimento, seu jeito.</span>
          <span>© {BRAND.year} · Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
