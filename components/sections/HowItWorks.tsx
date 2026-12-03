"use client";
import React from "react";
import { STEPS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";


export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              COMECE EM <span className="text-red-neon">POUCOS PASSOS.</span>
            </h2>
          </div>
        </AnimatedContent>

        <div className="relative">
          {/* line */}
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-red via-red-neon to-transparent md:left-1/2" />
          <div className="space-y-10">
            {STEPS.map((s, i) => (
              <AnimatedContent key={s.n} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
                <div className={`relative flex items-start gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-red bg-ink font-display text-sm font-bold text-red-neon shadow-[0_0_20px_rgba(240,0,36,0.5)]">
                    {s.n}
                  </div>
                  <div className="flex-1 rounded-2xl border border-white/10 bg-navy/60 p-6 backdrop-blur">
                    <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm text-gray">{s.desc}</p>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}