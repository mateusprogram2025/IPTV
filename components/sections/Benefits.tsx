"use client";

import React from "react";
import {
  Radio,
  Clapperboard,
  Tv,
  Drama,
  Trophy,
  Smartphone,
  Zap,
  MessageCircle,
} from "lucide-react";
import { BENEFITS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { CardContainer, CardBody, CardItem } from "@/components/ui/card-3d";
import { Spotlight } from "@/components/ui/spotlight";

const icons = [
  Radio,
  Clapperboard,
  Tv,
  Drama,
  Trophy,
  Smartphone,
  Zap,
  MessageCircle,
];

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-[#090a10]/75 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red/40 to-transparent" />
      <div className="pointer-events-none absolute -left-36 top-1/3 h-72 w-72 rounded-full bg-red/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-[10px] font-bold tracking-[0.24em] text-red-neon">
              UMA EXPERIÊNCIA COMPLETA
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
              MAIS POSSIBILIDADES.
              <br />
              <span className="text-white/45">MENOS COMPLICAÇÃO.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
              Uma apresentação organizada para você encontrar as opções e
              informações do serviço com facilidade.
            </p>
          </div>
        </AnimatedContent>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, index) => {
            const Icon = icons[index] ?? Zap;

            return (
              <AnimatedContent key={benefit.title} delay={index * 0.045} className="h-full">
                <CardContainer className="h-full">
                  <CardBody className="group/card relative h-full">
                    <article className="group relative flex h-full min-h-[205px] flex-col overflow-hidden rounded-2xl border border-white/[0.085] bg-gradient-to-br from-white/[0.065] to-white/[0.018] p-6 transition duration-300 hover:-translate-y-1 hover:border-red/35 hover:shadow-[0_20px_55px_rgba(0,0,0,0.35)]">
                      <Spotlight fill="rgba(240,0,36,0.24)" />
                      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-red/[0.08] blur-3xl transition duration-500 group-hover:bg-red/[0.16]" />

                      <CardItem translateZ={34} className="relative z-10 mb-6">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red/20 bg-red/10 text-red-neon transition duration-300 group-hover:scale-105 group-hover:bg-red/15">
                          <Icon className="h-5 w-5" strokeWidth={1.8} />
                        </div>
                      </CardItem>

                      <CardItem translateZ={24} className="relative z-10">
                        <h3 className="font-display text-lg font-bold text-white">
                          {benefit.title}
                        </h3>
                      </CardItem>

                      <CardItem translateZ={14} className="relative z-10 mt-2">
                        <p className="text-sm leading-6 text-white/45">
                          {benefit.desc}
                        </p>
                      </CardItem>

                      <div className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent transition-colors group-hover:via-red/30" />
                    </article>
                  </CardBody>
                </CardContainer>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
