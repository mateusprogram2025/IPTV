"use client";
import React from "react";
import { motion } from "framer-motion";
import { Play, Tv, Film, Trophy, Star } from "lucide-react";
import { waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { LightRays } from "@/components/ui/light-rays";
import { TiltedCard } from "@/components/ui/tilted-card";


const cards = [
  { title: "Canais ao vivo", icon: <Tv className="h-5 w-5" /> },
  { title: "Filmes", icon: <Film className="h-5 w-5" /> },
  { title: "Esportes", icon: <Trophy className="h-5 w-5" /> },
  { title: "Séries", icon: <Star className="h-5 w-5" /> },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <BackgroundBeams />
      <AnimatedGridPattern />
      <LightRays className="opacity-20" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8">
        {/* Left */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-red/40 bg-red/10 px-4 py-1.5 text-xs font-semibold text-red-neon"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-neon" />
            IPTV PLAY BRASIL
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl"
          >
            SEU <AnimatedGradientText>ENTRETENIMENTO.</AnimatedGradientText>
            <br />
            SEU JEITO.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-5 max-w-xl text-base text-gray md:text-lg"
          >
            Filmes, séries e canais ao vivo em uma experiência prática, com opções para todos os gostos e planos que cabem no seu bolso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#planos"
              className="shimmer inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-bold text-white transition hover:bg-red-neon"
            >
              CONHECER PLANOS
            </a>
            <a
              href={waLink(WA_MESSAGES.trial)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-red/50 hover:bg-red/10"
            >
              EXPERIMENTAR GRÁTIS
            </a>
            <a
              href={waLink(WA_MESSAGES.doubts)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-red/50 hover:bg-red/10"
            >
              FALAR NO WHATSAPP
            </a>
          </motion.div>
        </div>

        {/* Right - 3D TV */}
        <div className="relative flex items-center justify-center" style={{ perspective: 1200 }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* TV body */}
            <TiltedCard className="group" glare>
              <div className="relative w-[320px] md:w-[420px]">
                <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#1a1f33] to-[#0a0d18] p-3 shadow-2xl neon-border">
                  {/* screen */}
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
                    <div className="absolute inset-0 bg-gradient-to-br from-red/20 via-navy to-black" />
                    {/* grid removido para não sobrepor o texto */}
                    {/* floating cards */}
                    <div className="absolute left-4 top-4 z-10 flex gap-2">
                      {cards.map((c, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1 rounded-lg bg-black/60 px-2 py-1 text-[10px] text-white backdrop-blur"
                        >
                          {c.icon}
                          {c.title}
                        </div>
                      ))}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 z-10">
                      <div className="flex items-center gap-3 rounded-lg bg-black/60 p-3 backdrop-blur">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red">
                          <Play className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold text-white">IPTV Play Brasil</div>
                          <div className="text-[10px] text-gray">Seu entretenimento, seu jeito</div>
                        </div>
                      </div>
                    </div>
                    {/* glow */}
                    <div className="pointer-events-none absolute inset-0 bg-red/10 blur-2xl" />
                  </div>
                </div>
                {/* stand */}
                <div className="mx-auto mt-2 h-2 w-24 rounded bg-gradient-to-b from-gray/40 to-transparent" />
                <div className="mx-auto h-6 w-1 bg-gray/30" />
                <div className="mx-auto h-1 w-32 rounded bg-gray/20" />
              </div>
            </TiltedCard>

            {/* floating panels */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-10 hidden rounded-xl border border-red/30 bg-navy/80 p-3 backdrop-blur md:block"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="text-xs font-bold text-white">4K Ultra HD</div>
              <div className="text-[10px] text-gray">Qualidade premium</div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 bottom-20 hidden rounded-xl border border-red/30 bg-navy/80 p-3 backdrop-blur md:block"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="text-xs font-bold text-white">+1000 canais</div>
              <div className="text-[10px] text-gray">Quando disponíveis</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}