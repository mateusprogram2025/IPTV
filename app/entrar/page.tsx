"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

type Mode = "login" | "register" | "recovery";

export default function EntrarPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const redirectTo = searchParams.get("next");
  const safeNext = redirectTo?.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : "/conta";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const supabase = createClient();

      if (mode === "register") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/conta` },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/conta");
          router.refresh();
        } else {
          setMessage("Cadastro iniciado! Confira seu e-mail para confirmar a conta antes de entrar.");
        }
      } else if (mode === "recovery") {
        const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/redefinir-senha`,
        });
        if (authError) throw authError;
        setMessage("Se esse e-mail estiver cadastrado, você receberá um link para redefinir sua senha.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (authError) throw authError;
        router.replace(safeNext);
        router.refresh();
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível concluir. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}` },
      });
      if (authError) throw authError;
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível iniciar o acesso com Google.");
      setLoading(false);
    }
  }

  const title = mode === "register" ? "Crie sua conta" : mode === "recovery" ? "Recuperar senha" : "Acesse sua conta";
  const subtitle = mode === "register"
    ? "Cadastre seu e-mail para começar."
    : mode === "recovery"
      ? "Enviaremos um link para o e-mail informado."
      : "Entre para acessar sua área de cliente.";

  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-red/10 blur-[120px]" />
      <div className="relative z-10 w-full max-w-md">
        <Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white">
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </Link>

        <section className="rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-6 shadow-[0_28px_100px_rgba(0,0,0,.55)] backdrop-blur-xl sm:p-8">
          <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl border border-red/25 bg-red/10 text-red-neon">
            {mode === "recovery" ? <LockKeyhole className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
          </div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.24em] text-red-neon">IPTV Play Brasil</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-white/50">{subtitle}</p>

          {mode !== "recovery" && (
            <div className="mt-7 grid grid-cols-2 rounded-xl border border-white/10 bg-white/[.03] p-1">
              <button type="button" onClick={() => { setMode("login"); setError(""); setMessage(""); }} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${mode === "login" ? "bg-white/10 text-white shadow" : "text-white/45 hover:text-white"}`}>
                Entrar
              </button>
              <button type="button" onClick={() => { setMode("register"); setError(""); setMessage(""); }} className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${mode === "register" ? "bg-white/10 text-white shadow" : "text-white/45 hover:text-white"}`}>
                Criar conta
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-white/65">E-mail</span>
              <span className="flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 transition focus-within:border-red/60">
                <Mail className="h-4 w-4 text-white/35" />
                <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="seuemail@exemplo.com" className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25" />
              </span>
            </label>

            {mode !== "recovery" && (
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-white/65">Senha</span>
                <span className="flex h-12 items-center gap-3 rounded-xl border border-white/10 bg-black/25 px-4 transition focus-within:border-red/60">
                  <LockKeyhole className="h-4 w-4 text-white/35" />
                  <input required minLength={6} type={showPassword ? "text" : "password"} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo de 6 caracteres" className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/25" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"} className="text-white/35 transition hover:text-white">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </span>
              </label>
            )}

            {mode === "login" && (
              <div className="text-right">
                <button type="button" onClick={() => { setMode("recovery"); setError(""); setMessage(""); }} className="text-xs font-medium text-white/45 transition hover:text-red-neon">Esqueci minha senha</button>
              </div>
            )}

            {error && <p role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-xs leading-5 text-red-200">{error}</p>}
            {message && <p role="status" className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs leading-5 text-emerald-200">{message}</p>}

            <button disabled={loading} type="submit" className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red to-red-dark px-5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(240,0,36,.2)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
              {loading && <LoaderCircle className="h-4 w-4 animate-spin" />}
              {mode === "register" ? "Criar minha conta" : mode === "recovery" ? "Enviar link de recuperação" : "Entrar na minha conta"}
            </button>
          </form>

          {mode !== "recovery" && (
            <>
              <div className="my-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-widest text-white/25">
                <span className="h-px flex-1 bg-white/10" /> ou continue com <span className="h-px flex-1 bg-white/10" />
              </div>
              <button type="button" onClick={handleGoogle} disabled={loading} className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[.035] text-sm font-semibold text-white/80 transition hover:border-white/20 hover:bg-white/[.07] disabled:opacity-60">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-black text-[#4285F4]">G</span>
                Continuar com Google
              </button>
            </>
          )}

          {mode === "recovery" && (
            <button type="button" onClick={() => { setMode("login"); setError(""); setMessage(""); }} className="mt-5 w-full text-center text-sm text-white/45 transition hover:text-white">Voltar para entrar</button>
          )}
        </section>
        <p className="mt-6 text-center text-[11px] leading-5 text-white/30">Ao continuar, você concorda com os Termos de Uso e a Política de Privacidade.</p>
      </div>
    </main>
  );
}
