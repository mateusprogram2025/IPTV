"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, UserRound } from "lucide-react";
import { NAV_LINKS, waLink, WA_MESSAGES } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/Logo";
import { createClient } from "@/lib/supabase/client";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session?.user));
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    closeButtonRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const sectionHref = (href: string) => (href.startsWith("#") ? `/${href}` : href);
  const accountHref = isAuthenticated ? "/conta" : "/entrar";
  const accountLabel = isAuthenticated ? "Minha conta" : "Entrar";
  const mobileAccountLabel = isAuthenticated ? "MINHA CONTA" : "ENTRAR NA MINHA CONTA";

  return (
    <header className={cn(
      "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
      scrolled ? "glass border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]" : "bg-transparent"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 md:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="IPTV Play Brasil" onClick={() => setOpen(false)}>
          <Logo className="h-8 sm:h-9 md:h-10" />
        </Link>
        <nav aria-label="Navegação principal" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={sectionHref(link.href)} className="text-sm font-medium text-gray transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link href={accountHref} className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[.04] px-3 text-xs font-bold text-white transition hover:border-red/50 hover:bg-red/10 sm:gap-2 sm:px-4 sm:text-sm">
            <UserRound className="h-4 w-4" />
            {accountLabel}
          </Link>
          <a href={waLink(WA_MESSAGES.monthly)} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-red to-red-dark px-5 py-2 text-sm font-bold text-white shadow-[0_0_20px_rgba(240,0,36,0.4)] transition hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,38,63,0.6)] sm:inline-flex">
            ASSINAR AGORA
          </a>
          <button ref={menuButtonRef} type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-red/40 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button type="button" aria-label="Fechar menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 cursor-default bg-black/65 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />
            <motion.nav id="mobile-navigation" aria-label="Navegação móvel" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 32 }} className="fixed right-0 top-0 z-50 flex h-[100dvh] w-[min(88%,24rem)] flex-col overflow-y-auto border-l border-white/10 glass p-5 sm:p-6 lg:hidden">
              <div className="mb-6 flex items-center justify-between">
                <Logo className="h-8" />
                <button ref={closeButtonRef} type="button" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-red/40" onClick={() => setOpen(false)} aria-label="Fechar menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a key={link.href} href={sectionHref(link.href)} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3.5 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-auto space-y-3 pt-7">
                <Link href={accountHref} onClick={() => setOpen(false)} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-extrabold tracking-wide text-white">
                  <UserRound className="h-4 w-4" /> {mobileAccountLabel}
                </Link>
                <a href={waLink(WA_MESSAGES.doubts)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-red to-red-dark px-5 py-3 text-xs font-extrabold tracking-wide text-white shadow-[0_10px_30px_rgba(240,0,36,0.2)]">
                  FALAR COM A EQUIPE
                </a>
                <p className="mt-4 text-center text-[10px] text-white/30">IPTV PLAY BRASIL</p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
