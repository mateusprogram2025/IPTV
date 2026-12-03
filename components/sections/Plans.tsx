"use client";
import React from "react";
import { motion } from "framer-motion";
import { PLANS, waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { TiltedCard } from "@/components/ui/tilted-card";
import { GlareHover } from "@/components/ui/glare-hover";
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
              PLANOS E <span className="text-red-neon" style={{ display: "inline-block", transform: "translateZ(24px)" }}>PREÇOS</span>
            </motion.h2>
            <p className="mt-3 text-gray">ESCOLHA O PLANO IDEAL PARA VOCÊ.</p>
          </div>
        </AnimatedContent>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p, i) => (
            <AnimatedContent key={p.id} delay={i * 0.1}>
              <TiltedCard className="group h-full">
                <div
                  className={`relative h-full overflow-hidden rounded-2xl border p-6 transition ${
                    p.highlight ? "border-red/60 bg-gradient-to-b from-red/20 to-navy/80" : "border-white/10 bg-navy/60"
                  }`}
                >
                  {p.highlight && <BorderBeam />}
                  <GlareHover className="absolute inset-0" />

                  {p.badge && (
                    <div
                      className={`mb-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-wider ${
                        p.id === "annual" ? "bg-red-dark text-white" : "bg-red text-white"
                      }`}
                    >
                      {p.badge}
                    </div>
                  )}

                  <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                  <div className="mt-4">
                    <span className="font-display text-4xl font-bold text-white">{p.total}</span>
                  </div>
                  <div className="text-sm text-gray">{p.months} {p.months === 1 ? "mês de acesso" : "meses de acesso"}</div>
                  <div className="mt-2 text-sm text-red-neon">Equivalente mensal: {p.monthly}</div>

                  <div className="mt-6">
                    <a
                      href={waLink(WA_MESSAGES[p.messageKey])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <ShimmerButton className="w-full">
                        CONTRATAR
                      </ShimmerButton>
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