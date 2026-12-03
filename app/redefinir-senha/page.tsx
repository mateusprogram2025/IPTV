"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, LoaderCircle, LockKeyhole } from "lucide-react";

export default function RedefinirSenhaPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password !== confirmation) {
      setError("As senhas não coincidem.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setSuccess(true);
      window.setTimeout(() => router.replace("/entrar"), 1800);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível atualizar a senha.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[100svh] items-center justify-center px-4 py-28">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b0d14]/90 p-7 shadow-2xl sm:p-9">
        <Link href="/entrar" className="mb-8 inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
        <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-red/25 bg-red/10 text-red-neon"><LockKeyhole className="h-5 w-5" /></div>
        <p className="text-[11px] font-bold uppercase tracking-[.24em] text-red-neon">IPTV Play Brasil</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white">Nova senha</h1>
        <p className="mt-2 text-sm text-white/50">Escolha uma senha nova para sua conta.</p>
        {success ? (
          <p role="status" className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">Senha atualizada! Redirecionando para o login...</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <label className="block text-xs font-semibold text-white/65">Nova senha
              <input required minLength={6} type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none focus:border-red/60" />
            </label>
            <label className="block text-xs font-semibold text-white/65">Confirme a nova senha
              <input required minLength={6} type="password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none focus:border-red/60" />
            </label>
            {error && <p role="alert" className="rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-200">{error}</p>}
            <button disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red to-red-dark text-sm font-bold text-white disabled:opacity-60">
              {loading && <LoaderCircle className="h-4 w-4 animate-spin" />} Atualizar senha
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
