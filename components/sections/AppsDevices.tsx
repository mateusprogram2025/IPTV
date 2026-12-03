"use client";
import React from "react";
import { Smartphone, Monitor, Tablet, Tv, Box } from "lucide-react";
import { DEVICES, APPS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { FluidGlass } from "@/components/ui/fluid-glass";
import { TiltedCard } from "@/components/ui/tilted-card";

const deviceIcons: Record<string, React.ReactNode> = {
  "Smart TVs": <Tv className="h-6 w-6" />,
  Celulares: <Smartphone className="h-6 w-6" />,
  Tablets: <Tablet className="h-6 w-6" />,
  "TV Boxes": <Box className="h-6 w-6" />,
  Computadores: <Monitor className="h-6 w-6" />,
};

export function AppsDevices() {
  return (
    <section id="aplicativos" className="relative py-24 bg-navy/30">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              APLICATIVOS E <span className="text-red-neon">DISPOSITIVOS</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray">
              Compatibilidade confirmada com os dispositivos suportados.
            </p>
          </div>
        </AnimatedContent>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Devices */}
          <AnimatedContent>
            <FluidGlass className="p-6">
              <h3 className="mb-4 font-display text-xl font-bold text-white">Dispositivos compatíveis</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {DEVICES.map((d) => (
                  <TiltedCard key={d.name} className="group">
                    <div className="rounded-xl border border-white/10 bg-ink/60 p-4 text-center transition hover:border-red/40">
                      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-red/20 text-red-neon">
                        {deviceIcons[d.name]}
                      </div>
                      <div className="text-sm font-bold text-white">{d.name}</div>
                      <div className="mt-1 text-[11px] text-gray">{d.desc}</div>
                    </div>
                  </TiltedCard>
                ))}
              </div>
            </FluidGlass>
          </AnimatedContent>

          {/* Apps */}
          <AnimatedContent delay={0.1}>
            <FluidGlass className="p-6">
              <h3 className="mb-4 font-display text-xl font-bold text-white">Aplicativos para todos os dispositivos</h3>
              <div className="space-y-3">
                {APPS.map((a) => (
                  <div
                    key={a.name}
                    className="flex items-start gap-4 rounded-xl border border-white/10 bg-ink/60 p-4 transition hover:border-red/40"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-red to-red-dark font-display text-lg font-bold text-white">
                      {a.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-white">{a.name}</div>
                      <div className="text-sm text-gray">{a.desc}</div>
                      <div className="mt-1 text-[11px] text-red-neon">{a.devices}</div>
                    </div>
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