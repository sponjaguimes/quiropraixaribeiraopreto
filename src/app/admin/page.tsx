"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  RefreshCw,
  MessageCircle,
  Search,
  Inbox,
  Clock,
} from "lucide-react";
import type { Lead, LeadStatus } from "@/lib/lead-types";
import { leadWhatsappHref } from "@/lib/site";
import { cn } from "@/lib/utils";

const TABS: { value: LeadStatus | "todos"; label: string }[] = [
  { value: "novo", label: "Novos" },
  { value: "todos", label: "Todos" },
  { value: "confirmado", label: "Confirmados" },
  { value: "cancelado", label: "Cancelados" },
];

const STATUS_STYLES: Record<LeadStatus, string> = {
  novo: "bg-sage-100 text-sage-700",
  contatado: "bg-gold-400/20 text-gold-500",
  confirmado: "bg-sage-600 text-white",
  cancelado: "bg-warm-200 text-warm-600",
};

const STATUS_LABELS: Record<LeadStatus, string> = {
  novo: "Novo",
  contatado: "Contatado",
  confirmado: "Confirmado",
  cancelado: "Cancelado",
};

function timeAgo(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "agora mesmo";
  if (mins < 60) return `há ${mins} min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `há ${hours}h`;
  const days = Math.floor(hours / 24);
  return `há ${days}d`;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<LeadStatus | "todos">("novo");
  const [query, setQuery] = useState("");

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/leads", { cache: "no-store" });
    if (res.status === 401) {
      router.push("/login");
      return;
    }
    const data = await res.json();
    setLeads(data.leads ?? []);
    setLoading(false);
  }, [router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch on mount
    fetchLeads();
  }, [fetchLeads]);

  async function updateStatus(id: string, status: LeadStatus) {
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const matchesTab = tab === "todos" || lead.status === tab;
      const matchesQuery =
        !query ||
        lead.name.toLowerCase().includes(query.toLowerCase()) ||
        lead.phone.includes(query);
      return matchesTab && matchesQuery;
    });
  }, [leads, tab, query]);

  const newCount = leads.filter((l) => l.status === "novo").length;

  return (
    <div className="min-h-screen bg-warm-100">
      <header className="border-b border-warm-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div>
            <p className="font-heading text-xl text-moss-900">Leads</p>
            <p className="text-xs text-warm-400">Quiropraxia Ribeirão Preto</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchLeads}
              className="flex size-9 items-center justify-center rounded-full border border-warm-200 text-warm-600 transition-colors hover:bg-warm-100"
              aria-label="Atualizar"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-warm-200 px-3.5 py-2 text-xs font-medium text-warm-600 transition-colors hover:bg-warm-100"
            >
              <LogOut size={14} />
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {newCount > 0 && (
          <div className="mb-6 flex items-center justify-between rounded-2xl bg-sage-100 px-4 py-3 text-sm text-sage-700">
            <span>
              {newCount} {newCount === 1 ? "novo lead aguardando" : "novos leads aguardando"} contato do site.
            </span>
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-warm-200">
            {TABS.map((t) => (
              <button
                key={t.value}
                onClick={() => setTab(t.value)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                  tab === t.value
                    ? "bg-sage-600 text-white"
                    : "text-warm-500 hover:text-moss-900"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-warm-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome ou telefone"
              className="w-full rounded-full border border-warm-200 bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-sage-400 sm:w-64"
            />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {!loading && filtered.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-warm-200 bg-white py-16 text-center">
              <Inbox className="text-warm-300" size={28} />
              <p className="font-heading text-lg text-moss-900">
                Nenhum lead por aqui
              </p>
              <p className="max-w-xs text-sm text-warm-400">
                Assim que alguém preencher o formulário do site, o contato
                aparece automaticamente nesta lista.
              </p>
            </div>
          )}

          {filtered.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-col gap-4 rounded-2xl border border-warm-200/70 bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-moss-900">{lead.name}</p>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      STATUS_STYLES[lead.status]
                    )}
                  >
                    {STATUS_LABELS[lead.status]}
                  </span>
                </div>
                <p className="mt-1 text-sm text-warm-500">{lead.phone}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-warm-400">
                  {lead.painArea && <span>Dor: {lead.painArea}</span>}
                  {lead.duration && <span>Há {lead.duration}</span>}
                  {lead.priorTreatment && (
                    <span>Tratou antes: {lead.priorTreatment}</span>
                  )}
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {timeAgo(lead.createdAt)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={leadWhatsappHref(
                    lead.phone,
                    `Olá, ${lead.name.split(" ")[0]}! Aqui é da Quiropraxia Ribeirão Preto, recebemos seu contato pelo site.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-full bg-sage-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-sage-700"
                >
                  <MessageCircle size={14} />
                  WhatsApp
                </a>
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateStatus(lead.id, e.target.value as LeadStatus)
                  }
                  className="rounded-full border border-warm-200 bg-white px-3 py-2 text-xs text-warm-600 outline-none focus:border-sage-400"
                >
                  <option value="novo">Novo</option>
                  <option value="contatado">Contatado</option>
                  <option value="confirmado">Confirmado</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-warm-400">
          Protótipo funcional — Quiropraxia Ribeirão Preto · os leads ficam
          salvos em arquivo local do servidor (data/leads.json). Ainda não
          conectado a um banco de dados, prontuário ou financeiro reais.
        </p>
      </main>
    </div>
  );
}
