"use client";
import React from "react";
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
import { AnimatedContent } from "@/components/ui/animated-content";

export function InstagramSection() {
  return (
    <section className="relative py-24 bg-navy/30">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <AnimatedContent>
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-lg">
            <InstagramIcon className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            SIGA-NOS NO <span className="text-red-neon">INSTAGRAM</span>
          </h2>
          <p className="mt-4 text-gray">
            Acompanhe novidades, dicas e conteúdos do IPTV Play Brasil.
          </p>
          <a
            href="https://www.instagram.com/revendedor.iptv?utm_source=qr&dmpr=MWtpOWU3NDl3MXZsNg=="
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-8 py-3 text-sm font-bold text-white transition hover:opacity-90"
          >
            <InstagramIcon className="h-4 w-4" /> @revendedor.iptv
          </a>
        </AnimatedContent>
      </div>
    </section>
  );
}