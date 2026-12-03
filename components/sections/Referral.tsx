"use client";
import React from "react";
import { Users, Gift, Share2 } from "lucide-react";
import { waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { TiltedCard } from "@/components/ui/tilted-card";
import { GlareHover } from "@/components/ui/glare-hover";

export function Referral() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <AnimatedContent>
            <div>
              <h2 className="font-display text-3xl font-bold md:text-5xl">
                INDIQUE UM AMIGO E <span className="text-red-neon">GANHE DESCONTO!</span>
              </h2>
              <p className="mt-4 text-gray">
                Compartilhe nossa oferta com seus amigos e aproveite descontos ao indicar novos clientes, conforme as condições da promoção.
              </p>
              <a
                href={waLink(WA_MESSAGES.referral)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-bold text-white transition hover:bg-red-neon"
              >
                QUERO SABER MAIS
              </a>
            </div>
          </AnimatedContent>

          <AnimatedContent delay={0.2}>
            <TiltedCard className="group">
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy/80 to-ink p-8">
                <GlareHover className="absolute inset-0" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red to-red-dark font-display text-2xl font-bold text-white shadow-[0_0_40px_rgba(240,0,36,0.6)]">
                    <Gift className="h-9 w-9" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">Programa de indicação</h3>
                  <p className="mt-2 text-sm text-gray">
                    Compartilhe, indique e aproveite benefícios exclusivos.
                  </p>
                  <div className="mt-6 flex gap-4">
                    <div className="flex flex-col items-center rounded-xl border border-white/10 bg-ink/60 px-4 py-3">
                      <Users className="h-5 w-5 text-red-neon" />
                      <span className="mt-1 text-xs text-gray">Amigos</span>
                    </div>
                    <div className="flex flex-col items-center rounded-xl border border-white/10 bg-ink/60 px-4 py-3">
                      <Share2 className="h-5 w-5 text-red-neon" />
                      <span className="mt-1 text-xs text-gray">Compartilhe</span>
                    </div>
                    <div className="flex flex-col items-center rounded-xl border border-white/10 bg-ink/60 px-4 py-3">
                      <Gift className="h-5 w-5 text-red-neon" />
                      <span className="mt-1 text-xs text-gray">Desconto</span>
                    </div>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}