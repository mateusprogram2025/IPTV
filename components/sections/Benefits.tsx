"use client";
import React from "react";
import { BENEFITS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { CardContainer, CardBody, CardItem } from "@/components/ui/card-3d";
import { Spotlight } from "@/components/ui/spotlight";
import { GlareHover } from "@/components/ui/glare-hover";

const icons = ["📡","🎬","📺","🎭","⚽","📱","⚡","💬"];

export function Benefits() {
  return (
    <section className="relative py-24 bg-navy/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              MAIS ENTRETENIMENTO EM <span className="text-red-neon">UM SÓ LUGAR.</span>
            </h2>
          </div>
        </AnimatedContent>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <AnimatedContent key={b.title} delay={i * 0.05}>
              <CardContainer className="h-full">
                <CardBody className="group relative h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-navy/80 to-ink p-6 transition hover:border-red/40">
                    <Spotlight />
                    <GlareHover className="absolute inset-0" />
                    <CardItem translateZ={40} className="mb-3 text-3xl">
                      {icons[i]}
                    </CardItem>
                    <CardItem translateZ={30} className="text-lg font-bold text-white">
                      {b.title}
                    </CardItem>
                    <CardItem translateZ={20} className="mt-2 text-sm text-gray">
                      {b.desc}
                    </CardItem>
                    <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-red/20 blur-3xl" />
                  </div>
                </CardBody>
              </CardContainer>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}