"use client";
import React from "react";
import { waLink, WA_MESSAGES } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { MovingBorder } from "@/components/ui/moving-border";

export function FreeTrial() {
  return (
    <section className="relative py-24 bg-navy/30">
      <div className="mx-auto max-w-3xl px-4 text-center md:px-8">
        <AnimatedContent>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            AINDA NÃO CONHECE <span className="text-red-neon">NOSSO SERVIÇO?</span>
          </h2>
          <p className="mt-4 text-gray">
            Entre em contato e saiba como solicitar seu teste gratuito.
          </p>
          <div className="mt-8 flex justify-center">
            <MovingBorder borderRadius="9999px" className="px-8 py-3">
              <a
                href={waLink(WA_MESSAGES.trial)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white"
              >
                EXPERIMENTAR GRÁTIS
              </a>
            </MovingBorder>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}