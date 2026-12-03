"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Play,
  Tv,
  Film,
  Trophy,
  Star,
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  MonitorSmartphone,
} from "lucide-react";
import { waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { LightRays } from "@/components/ui/light-rays";
import { TiltedCard } from "@/components/ui/tilted-card";

const contentTypes = [
  { title: "Canais ao vivo", icon: Tv },
  { title: "Filmes", icon: Film },
  { title: "Esportes", icon: Trophy },
  { title: "Séries", icon: Star },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="hero-section relative isolate flex min-h-[auto] items-center overflow-hidden pb-16 pt-32 sm:pb-20 md:min-h-[90svh] md:pb-24 md:pt-28"
    >
      <div className="hero-glow hero-glow-primary" aria-hidden="true" />
      <div className="hero-glow hero-glow-secondary" aria-hidden="true" />
      <BackgroundBeams className="opacity-50" />
      <AnimatedGridPattern className="opacity-70" />
      <LightRays className="opacity-20" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:grid-cols-[1.02fr_0.98fr] md:gap-8 md:px-8 lg:gap-14">
        <div className="relative z-10 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-red/25 bg-red/10 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-red-neon shadow-[0_0_28px_rgba(240,0,36,0.10)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-neon opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-neon" />
            </span>
            IPTV PLAY BRASIL
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="max-w-3xl font-display text-[clamp(2.7rem,7vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.055em] text-white"
          >
            O SEU PRÓXIMO
            <br />
            <AnimatedGradientText className="pb-1">
              JEITO DE ASSISTIR.
            </AnimatedGradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-[15px] leading-7 text-white/60 sm:text-base"
          >
            Uma experiência de entretenimento pensada para reunir diferentes
            opções de conteúdo em uma interface simples, prática e feita para
            acompanhar você.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <a
              href="#planos"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red to-red-dark px-7 py-3 text-center text-xs font-extrabold tracking-[0.12em] text-white shadow-[0_12px_38px_rgba(240,0,36,0.26)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(240,0,36,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon"
            >
              CONHECER PLANOS
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={waLink(WA_MESSAGES.doubts)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.035] px-7 py-3 text-center text-xs font-bold tracking-[0.12em] text-white/85 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-red/45 hover:bg-red/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon"
            >
              FALAR COM A EQUIPE
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5"
          >
            <div className="flex items-center gap-2 text-xs text-white/55">
              <Sparkles className="h-4 w-4 text-red-neon" />
              Interface intuitiva
            </div>
            <div className="flex items-center gap-2 text-xs text-white/55">
              <MonitorSmartphone className="h-4 w-4 text-red-neon" />
              Diferentes dispositivos
            </div>
          </motion.div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center px-2 sm:px-6 md:px-0">
          <div className="hero-display-halo" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24, rotateY: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full"
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
          >
            <TiltedCard className="group relative w-full" glare>
              <div className="relative mx-auto w-full max-w-[500px] rounded-[28px] border border-white/15 bg-gradient-to-br from-white/15 via-[#17121b] to-[#07080d] p-2.5 shadow-[0_35px_100px_rgba(0,0,0,0.65)] sm:rounded-[34px] sm:p-3">
                <div className="relative aspect-[1.15/1] overflow-hidden rounded-[20px] border border-white/10 bg-[#08090e] sm:aspect-[1.18/1] sm:rounded-[26px]">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_8%,rgba(240,0,36,0.30),transparent_48%),linear-gradient(145deg,#17111b_0%,#0b0d15_48%,#050609_100%)]" />
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:34px_34px]" />
                  <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-red/20 blur-[90px]" />
                  <div className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-red-dark/30 blur-[90px]" />

                  <div className="relative z-10 flex h-full flex-col p-4 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-red text-white shadow-[0_0_24px_rgba(240,0,36,0.4)]">
                          <Play className="ml-0.5 h-4 w-4 fill-current" />
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold tracking-[0.2em] text-white sm:text-xs">
                            IPTV PLAY
                          </div>
                          <div className="mt-0.5 text-[9px] tracking-[0.16em] text-white/40">
                            BRASIL
                          </div>
                        </div>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[9px] font-semibold tracking-[0.16em] text-white/60">
                        SUA EXPERIÊNCIA
                      </div>
                    </div>

                    <div className="my-auto py-7">
                      <div className="mb-3 flex items-center gap-2 text-[9px] font-bold tracking-[0.24em] text-red-neon sm:text-[10px]">
                        <span className="h-px w-6 bg-red-neon" />
                        ENTRETENIMENTO EM DESTAQUE
                      </div>
                      <div className="max-w-sm font-display text-3xl font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl">
                        Tudo em um
                        <br />
                        só lugar<span className="text-red-neon">.</span>
                      </div>
                      <p className="mt-3 max-w-xs text-[10px] leading-5 text-white/45 sm:text-xs">
                        Explore diferentes categorias em uma apresentação
                        simples e organizada.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {contentTypes.map(({ title, icon: Icon }, index) => (
                        <div
                          key={title}
                          className="flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red/15 text-red-neon">
                            <Icon className="h-4 w-4" />
                          </div>
                          <span className="truncate text-[10px] font-semibold text-white/85 sm:text-xs">
                            {title}
                          </span>
                          <span className="ml-auto text-[9px] text-white/25">
                            0{index + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-x-[18%] -bottom-1 h-2 rounded-full bg-red/40 blur-xl" />
              </div>
              <div className="mx-auto mt-3 h-2 w-24 rounded-b-full bg-gradient-to-b from-white/25 to-white/5" />
              <div className="mx-auto h-7 w-2 rounded-b bg-gradient-to-b from-white/15 to-white/5" />
              <div className="mx-auto h-1.5 w-28 rounded-full bg-white/10 shadow-[0_5px_18px_rgba(0,0,0,0.5)]" />
            </TiltedCard>

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 top-[18%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101018]/90 px-4 py-3 shadow-2xl backdrop-blur-xl sm:flex md:-left-8"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red/15 text-red-neon">
                <Tv className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-white">Uma tela simples</div>
                <div className="mt-0.5 text-[9px] text-white/40">Navegação intuitiva</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 bottom-[18%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101018]/90 px-4 py-3 shadow-2xl backdrop-blur-xl sm:flex md:-right-8"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                <MonitorSmartphone className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-white">Mais possibilidades</div>
                <div className="mt-0.5 text-[9px] text-white/40">Consulte compatibilidade</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <a
        href="#servico"
        aria-label="Conheça o serviço"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[9px] font-bold tracking-[0.22em] text-white/30 transition hover:text-white/70 md:flex"
      >
        DESCUBRA MAIS
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
