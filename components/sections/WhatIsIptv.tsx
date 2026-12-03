"use client";
import React from "react";
import { Tv, Film, Trophy, Smartphone, Monitor } from "lucide-react";
import { AnimatedContent } from "@/components/ui/animated-content";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { MovingBorder } from "@/components/ui/moving-border";

const items = [
  { title: "Canais ao vivo", description: "Acesse canais de diferentes categorias.", icon: <Tv className="h-6 w-6" /> },
  { title: "Filmes", description: "Um acervo variado para todos os gostos.", icon: <Film className="h-6 w-6" /> },
  { title: "Séries", description: "Maratonas e novidades quando quiser.", icon: <Film className="h-6 w-6" /> },
  { title: "Esportes", description: "Eventos esportivos quando disponíveis.", icon: <Trophy className="h-6 w-6" /> },
  { title: "Dispositivos", description: "Compatível com aparelhos suportados.", icon: <Smartphone className="h-6 w-6" /> },
  { title: "Categorias", description: "Diferentes categorias de entretenimento.", icon: <Monitor className="h-6 w-6" /> },
];

export function WhatIsIptv() {
  return (
    <section id="servico" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              AFINAL, O QUE É <span className="text-red-neon">IPTV</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray">
              IPTV é uma tecnologia que permite distribuir conteúdo televisivo pela internet, oferecendo uma maneira diferente de acessar conteúdos de entretenimento.
            </p>
          </div>
        </AnimatedContent>

        <HoverEffect items={items} />

        <AnimatedContent delay={0.2}>
          <div className="mt-12 flex justify-center">
            <MovingBorder
              borderRadius="1.5rem"
              containerClassName="max-w-2xl"
              className="px-8 py-6 text-center"
            >
              <p className="font-display text-xl font-bold text-red-neon">
                TUDO ISSO EM UMA EXPERIÊNCIA PRÁTICA E ACESSÍVEL.
              </p>
            </MovingBorder>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}