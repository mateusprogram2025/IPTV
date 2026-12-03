"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { PLANS, waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { TiltedCard } from "@/components/ui/tilted-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export function Plans() {
  return (
    <section id="planos" className="relative isolate overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-[min(90%,900px)] -translate-x-1/2 rounded-full bg-red/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red/20 bg-red/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-red-neon">
              <Sparkles className="h-3.5 w-3.5" />
              PLANOS DISPONÍVEIS
            </div>
            <motion.h2
              whileHover={{ rotateX: -3, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl"
              style={{ transformStyle: "preserve-3d", perspective: 900 }}
            >
              ESCOLHA COMO QUER
              <br className="hidden sm:block" />
              <span className="text-red-neon"> APROVEITAR.</span>
            </motion.h2>
            <p className="mt-4 text-sm leading-6 text-white/50 sm:text-base">
              Compare os períodos disponíveis e escolha a opção que combina
              com você.
            </p>
          </div>
        </AnimatedContent>

        <div className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-4">
          {PLANS.map((plan, index) => (
            <AnimatedContent key={plan.id} delay={index * 0.08} className="h-full">
              <TiltedCard className="group h-full">
                <article
                  className={`relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[26px] border p-6 transition duration-300 hover:-translate-y-1 ${
                    plan.highlight
                      ? "border-red/50 bg-gradient-to-b from-[#2a0d18] via-[#160d17] to-[#0a0b12] shadow-[0_20px_70px_rgba(240,0,36,0.13)]"
                      : "border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.025] hover:border-white/20 hover:shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
                  }`}
                >
                  {plan.highlight && (
                    <>
                      <BorderBeam duration={7} />
                      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red/20 blur-[55px]" />
                    </>
                  )}

                  <div className="relative z-10 flex min-h-7 items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/45">
                      {plan.months === 1 ? "01 MÊS" : `${String(plan.months).padStart(2, "0")} MESES`}
                    </span>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-2.5 py-1 text-[9px] font-extrabold tracking-[0.12em] ${
                          plan.highlight
                            ? "bg-red text-white shadow-[0_0_22px_rgba(240,0,36,0.25)]"
                            : "border border-white/15 bg-white/10 text-white/75"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-5">
                    <h3 className="font-display text-xl font-bold tracking-wide text-white">
                      {plan.name}
                    </h3>
                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-[2.35rem] font-bold leading-none tracking-[-0.055em] text-white sm:text-[2.6rem]">
                        {plan.total}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/40">
                      {plan.months === 1 ? "1 mês de acesso" : `${plan.months} meses de acesso`}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 border-t border-white/10 pt-5">
                    <div className="flex items-start gap-2.5 text-xs leading-5 text-white/60">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-neon" />
                      <span>
                        Equivalente mensal de{" "}
                        <strong className="font-semibold text-white">{plan.monthly}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto pt-7">
                    <a
                      href={waLink(WA_MESSAGES[plan.messageKey])}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar contratação do plano ${plan.name.toLowerCase()} pelo WhatsApp`}
                      className="block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon"
                    >
                      <ShimmerButton className="w-full gap-2">
                        ESCOLHER PLANO
                        <ArrowUpRight className="h-4 w-4" />
                      </ShimmerButton>
                    </a>
                    <p className="mt-3 text-center text-[10px] text-white/30">
                      Atendimento pelo WhatsApp
                    </p>
                  </div>
                </article>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
