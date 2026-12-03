import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import { LogOut, ShieldCheck, UserRound } from "lucide-react";

function AccountLoading() {
  return (
    <section
      aria-label="Carregando sua conta"
      className="animate-pulse rounded-3xl border border-white/10 bg-[#0b0d14]/85 p-6 shadow-2xl sm:p-8"
    >
      <div className="h-6 w-44 rounded bg-white/10" />
      <div className="mt-4 h-4 w-64 max-w-full rounded bg-white/[.06]" />
      <div className="mt-8 h-20 rounded-2xl bg-white/[.04]" />
    </section>
  );
}

async function AccountDetails() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/entrar");
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-[#0b0d14]/85 p-6 shadow-2xl sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-red/25 bg-red/10 text-red-neon">
          <UserRound className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white">Bem-vindo à sua conta</h2>
          <p className="mt-1 break-all text-sm text-white/50">{user.email}</p>
        </div>
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
        <p className="text-sm leading-6 text-white/55">
          Sua autenticação está ativa. As funções de perfil e solicitações serão
          disponibilizadas depois que configurarmos as tabelas e as permissões do banco de dados.
        </p>
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <form action={signOut}>
          <button className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 px-4 text-sm font-semibold text-white/75 transition hover:border-red/40 hover:text-white">
            <LogOut className="h-4 w-4" /> Sair da conta
          </button>
        </form>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-xl bg-white/[.06] px-4 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
        >
          Voltar ao início
        </Link>
      </div>
    </section>
  );
}

export default function ContaPage() {
  return (
    <section className="min-h-[100svh] px-4 pb-20 pt-32">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-red-neon">
            IPTV Play Brasil
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Minha conta
          </h1>
          <p className="mt-2 text-sm text-white/50">Área de acesso do cliente.</p>
        </div>

        <Suspense fallback={<AccountLoading />}>
          <AccountDetails />
        </Suspense>
      </div>
    </section>
  );
}
