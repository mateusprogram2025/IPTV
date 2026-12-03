"use client";
import React, { useState } from "react";
import { FAQS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 bg-navy/30">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              PERGUNTAS <span className="text-red-neon">FREQUENTES</span>
            </h2>
          </div>
        </AnimatedContent>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-white/10 bg-navy/60"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-semibold text-white">{f.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-red-neon transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-4 text-sm text-gray">{f.a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}