import React from "react";
import Link from "next/link";
import { AnimatedContent } from "@/components/ui/animated-content";

export function InstitutionalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative min-h-screen py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <AnimatedContent>
          <h1 className="font-display text-3xl font-bold md:text-5xl">
            {title}
          </h1>
          <div className="mt-8 space-y-4 text-gray leading-relaxed">{children}</div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-bold text-white transition hover:border-red/50">
              Voltar ao início
            </Link>
            <a href="https://wa.me/5581999430945" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-red px-5 py-2 text-sm font-bold text-white transition hover:bg-red-neon">
              Falar no WhatsApp
            </a>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}