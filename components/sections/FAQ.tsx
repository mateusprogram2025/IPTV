"use client";
import React, { useState } from "react";
import { FAQS } from "@/lib/config";
import { AnimatedContent } from "@/components/ui/animated-content";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-navy/30 py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <AnimatedContent>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              PERGUNTAS <span className="text-red-neon">FREQUENTES</span>
            </h2>
          </div>
        </AnimatedContent>

        <div className="space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            const panelId = `faq-panel-${index}`;
            const triggerId = `faq-trigger-${index}`;

            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-white/10 bg-navy/60"
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-semibold text-white">{item.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-red-neon transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-4 text-sm text-gray">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
