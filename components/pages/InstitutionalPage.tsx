import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText, MessageCircle } from "lucide-react";
import { AnimatedContent } from "@/components/ui/animated-content";

export function InstitutionalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="institutional-page relative isolate min-h-screen overflow-hidden pb-20 pt-28 sm:pt-32">
      <div className="institutional-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 md:px-8">
        <AnimatedContent>
          <nav aria-label="Navegação estrutural" className="mb-8 flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="transition hover:text-white">Início</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/75">{title}</span>
          </nav>

          <header className="mb-8 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red/20 bg-red/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-red-neon">
              <FileText className="h-3.5 w-3.5" />
              INFORMAÇÕES OFICIAIS
            </div>
            <h1 className="font-display text-3xl font-bold tracking-[-0.045em] text-white sm:text-4xl md:text-5xl">{title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/50 sm:text-base">
              Consulte as informações do IPTV Play Brasil e, em caso de dúvidas,
              utilize os canais oficiais de atendimento.
            </p>
          </header>

          <article className="institutional-card rounded-[26px] border border-white/10 bg-gradient-to-br from-white/[0.065] to-white/[0.02] p-5 shadow-[0_26px_90px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-8 md:p-10">
            <div className="institutional-content space-y-5 text-sm leading-7 text-white/65 sm:text-[15px]">
              {children}
            </div>
            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-5 py-2.5 text-xs font-bold text-white/80 transition hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon">
                <ArrowLeft className="h-4 w-4" />
                VOLTAR AO INÍCIO
              </Link>
              <a href="https://wa.me/5581999430945" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red to-red-dark px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_30px_rgba(240,0,36,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(240,0,36,0.3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon">
                <MessageCircle className="h-4 w-4" />
                FALAR COM A EQUIPE
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          <p className="mx-auto mt-6 max-w-2xl text-center text-[10px] leading-5 text-white/25">
            IPTV PLAY BRASIL · Consulte sempre a versão vigente das informações
            disponibilizadas nesta página.
          </p>
        </AnimatedContent>
      </div>
    </section>
  );
}
