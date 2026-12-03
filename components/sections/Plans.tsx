"use client";
import React from "react";
import { motion } from "framer-motion";
import { PLANS, waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { TiltedCard } from "@/components/ui/tilted-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export function Plans() {
  return (
    <section id="planos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-4 text-center" style={{ perspective: 900 }}>
            <motion.h2
              whileHover={{ rotateY: 12, rotateX: -6, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="font-display text-3xl font-bold md:text-5xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              PLANOS E{" "}
              <span
                className="text-red-neon"
                style={{ display: "inline-block", transform: "translateZ(24px)" }}
              >
                PREÇOS
              </span>
            </motion.h2>
            <p className="mt-3 text-gray">ESCOLHA O PLANO IDEAL PARA VOCÊ.</p>
          </div>
        </AnimatedContent>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, index) => (
            <AnimatedContent key={plan.id} delay={index * 0.1}>
              <TiltedCard className="group h-full">
                <div
                  className={`relative h-full overflow-hidden rounded-2xl border p-6 transition ${
                    plan.highlight
                      ? "border-red/60 bg-gradient-to-b from-red/20 to-navy/80"
                      : "border-white/10 bg-navy/60"
                  }`}
                >
                  {plan.highlight && <BorderBeam />}

                  {plan.badge && (
                    <div
                      className={`mb-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-wider ${
                        plan.id === "annual" ? "bg-red-dark text-white" : "bg-red text-white"
                      }`}
                    >
                      {plan.badge}
                    </div>
                  )}

                  <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                  <div className="mt-4">
                    <span className="font-display text-4xl font-bold text-white">
                      {plan.total}
                    </span>
                  </div>
                  <div className="text-sm text-gray">
                    {plan.months} {plan.months === 1 ? "mês de acesso" : "meses de acesso"}
                  </div>
                  <div className="mt-2 text-sm text-red-neon">
                    Equivalente mensal: {plan.monthly}
                  </div>

                  <div className="mt-6">
                    <a
                      href={waLink(WA_MESSAGES[plan.messageKey])}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Contratar plano ${plan.name.toLowerCase()}`}
                      className="block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-neon"
                    >
                      <ShimmerButton className="w-full">CONTRATAR</ShimmerButton>
                    </a>
                  </div>
                </div>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
