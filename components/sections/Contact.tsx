"use client";
import React from "react";
import { waLink, WA_MESSAGES, WHATSAPP } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { MessageCircle, HelpCircle } from "lucide-react";

export function Contact() {
  return (
    <section id="contato" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <AnimatedContent>
          <h2 className="font-display text-3xl font-bold md:text-5xl">
            CONTATO E <span className="text-red-neon">SUPORTE</span>
          </h2>
          <p className="mt-4 text-gray">
            Todo o atendimento é realizado diretamente pelo WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={waLink(WA_MESSAGES.support)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-bold text-white transition hover:bg-red-neon"
            >
              <MessageCircle className="h-4 w-4" /> SUPORTE
            </a>
            <a
              href={waLink(WA_MESSAGES.doubts)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-red/50"
            >
              <HelpCircle className="h-4 w-4" /> DÚVIDAS
            </a>
          </div>
          <p className="mt-6 text-sm text-gray">WhatsApp: {WHATSAPP.number}</p>
        </AnimatedContent>
      </div>
    </section>
  );
}