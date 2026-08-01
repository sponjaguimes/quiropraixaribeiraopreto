"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Não foi possível entrar.");
        return;
      }
      router.push("/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-moss-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl"
      >
        <div className="flex size-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-700">
          <Lock size={22} strokeWidth={1.7} />
        </div>
        <p className="mt-5 font-heading text-xl text-moss-900">
          Painel da clínica
        </p>
        <p className="mt-1 text-sm text-warm-500">
          Acesso restrito à equipe da Quiropraxia Ribeirão Preto.
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Senha de acesso"
          autoFocus
          className="mt-6 w-full rounded-xl border border-warm-200 bg-cream/50 px-4 py-3 text-sm outline-none transition-colors focus:border-sage-400"
        />
        {error && <p className="mt-2 text-sm text-destructive">{error}</p>}

        <Button
          type="submit"
          disabled={loading || !password}
          className="mt-5 w-full rounded-full bg-sage-600 py-6 text-white hover:bg-sage-700 disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </div>
  );
}
