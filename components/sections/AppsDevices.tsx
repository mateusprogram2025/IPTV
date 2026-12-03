"use client";

import React from "react";
import { Smartphone, Monitor, Tablet, Tv, Box, ArrowUpRight } from "lucide-react";
import { DEVICES, APPS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { FluidGlass } from "@/components/ui/fluid-glass";
import { TiltedCard } from "@/components/ui/tilted-card";

const deviceIcons: Record<string, React.ReactNode> = {
  "Smart TVs": <Tv className="h-5 w-5" />,
  Celulares: <Smartphone className="h-5 w-5" />,
  Tablets: <Tablet className="h-5 w-5" />,
  "TV Boxes": <Box className="h-5 w-5" />,
  Computadores: <Monitor className="h-5 w-5" />,
};

export function AppsDevices() {
  return (
    <section id="aplicativos" className="relative overflow-hidden bg-[#090a10]/65 py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-red/[0.08] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-[10px] font-bold tracking-[0.24em] text-red-neon">
              ACESSO EM DIFERENTES TELAS
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
              SEU DISPOSITIVO.
              <br />
              <span className="text-white/45">SUA EXPERIÊNCIA.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/45 sm:text-base">
              Confira as categorias de dispositivos e consulte nossa equipe
              para confirmar a compatibilidade do seu aparelho.
            </p>
          </div>
        </AnimatedContent>

        <div className="grid items-stretch gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <AnimatedContent className="h-full">
            <FluidGlass className="h-full rounded-[26px] border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.25)] sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-red-neon">
                    DISPOSITIVOS
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    Onde assistir
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60">
                  <Monitor className="h-5 w-5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {DEVICES.map((device) => (
                  <TiltedCard key={device.name} className="group">
                    <div className="flex min-h-[126px] flex-col items-start rounded-2xl border border-white/[0.08] bg-black/20 p-4 transition duration-300 hover:border-red/35 hover:bg-red/[0.045]">
                      <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-red/10 text-red-neon">
                        {deviceIcons[device.name]}
                      </div>
                      <div className="text-xs font-bold text-white">{device.name}</div>
                      <div className="mt-1 text-[10px] leading-4 text-white/40">
                        {device.desc}
                      </div>
                    </div>
                  </TiltedCard>
                ))}
              </div>
            </FluidGlass>
          </AnimatedContent>

          <AnimatedContent delay={0.1} className="h-full">
            <FluidGlass className="h-full rounded-[26px] border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.025] p-5 shadow-[0_22px_70px_rgba(0,0,0,0.25)] sm:p-7">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.18em] text-red-neon">
                    APLICATIVOS
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    Opções de acesso
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/60">
                  <Smartphone className="h-5 w-5" />
                </div>
              </div>

              <div className="space-y-3">
                {APPS.map((app, index) => (
                  <div
                    key={app.name}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/20 p-4 transition duration-300 hover:border-red/30 hover:bg-red/[0.035]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red/20 bg-red/10 font-display text-base font-bold text-red-neon">
                      {app.name.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white">{app.name}</div>
                      <div className="mt-1 text-xs leading-5 text-white/45">
                        {app.desc}
                      </div>
                      <div className="mt-1 text-[10px] leading-4 text-red-neon/80">
                        {app.devices}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/20 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-neon" />
                  </div>
                ))}
              </div>
            </FluidGlass>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
