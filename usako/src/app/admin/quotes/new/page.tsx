"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { TVA_MENTION, formatEuros } from "../../../../lib/billing";

type ClientOption = { id: number; name: string | null; email: string };
type Line = { label: string; amount: string };

function toCents(value: string): number {
  const n = Number.parseFloat(value.replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

function inDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function NewQuotePage() {
  const router = useRouter();
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [lines, setLines] = useState<Line[]>([{ label: "", amount: "" }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/clients")
      .then((r) => r.json())
      .then(setClients);
  }, []);

  const total = lines.reduce((sum, l) => sum + toCents(l.amount), 0);

  function updateLine(index: number, patch: Partial<Line>) {
    setLines((current) =>
      current.map((line, i) => (i === index ? { ...line, ...patch } : line)),
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const cleaned = lines
      .map((l) => ({ label: l.label.trim(), amount: toCents(l.amount) }))
      .filter((l) => l.label || l.amount);
    if (cleaned.length === 0 || cleaned.some((l) => !l.label || l.amount <= 0)) {
      setError("Chaque ligne a besoin d'un libellé et d'un montant positif.");
      return;
    }

    setLoading(true);
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/quotes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: Number(form.get("clientId")),
        description: form.get("description"),
        validUntil: form.get("validUntil"),
        status: form.get("status"),
        lines: cleaned,
      }),
    });

    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Une erreur est survenue.");
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]";

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-2xl space-y-8">
        <header className="space-y-2">
          <Link
            href="/admin"
            className="text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            &larr; Retour au tableau de bord
          </Link>
          <h1 className="text-2xl font-semibold text-white">Nouveau devis</h1>
          <p className="text-sm text-slate-300/70">
            Le numéro (D-{new Date().getFullYear()}-001, 002...) est attribué
            automatiquement.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <label className="block space-y-2 text-sm text-slate-300">
            Client *
            <select name="clientId" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Choisir un client
              </option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name || c.email} {c.name ? `(${c.email})` : ""}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2 text-sm text-slate-300">
            Intitulé
            <input
              name="description"
              placeholder="Création de site vitrine"
              className={inputClass}
            />
          </label>

          <div className="space-y-3">
            <p className="text-sm text-slate-300">Lignes *</p>
            {lines.map((line, index) => (
              <div key={index} className="flex gap-2">
                <input
                  value={line.label}
                  onChange={(e) => updateLine(index, { label: e.target.value })}
                  placeholder="Maquette et design, 5 pages..."
                  className={`${inputClass} flex-1`}
                />
                <div className="relative w-36 shrink-0">
                  <input
                    value={line.amount}
                    onChange={(e) => updateLine(index, { amount: e.target.value })}
                    inputMode="decimal"
                    placeholder="0,00"
                    className={`${inputClass} pr-8 text-right`}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    €
                  </span>
                </div>
                {lines.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLines((current) => current.filter((_, i) => i !== index))
                    }
                    className="shrink-0 rounded-full border border-white/10 px-3 text-sm text-slate-400 transition hover:border-rose-500/30 hover:text-rose-400"
                    title="Retirer la ligne"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => setLines((current) => [...current, { label: "", amount: "" }])}
              className="rounded-full border border-[#5ce1ff40] px-4 py-2 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14]"
            >
              + Ligne
            </button>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <span className="text-sm text-slate-300">Total</span>
            <span className="text-lg font-semibold text-white">{formatEuros(total)}</span>
          </div>
          <p className="text-xs text-slate-400">{TVA_MENTION}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2 text-sm text-slate-300">
              Valable jusqu&apos;au
              <input
                type="date"
                name="validUntil"
                defaultValue={inDays(30)}
                className={inputClass}
              />
            </label>
            <label className="block space-y-2 text-sm text-slate-300">
              Statut
              <select name="status" defaultValue="DRAFT" className={inputClass}>
                <option value="DRAFT">Brouillon</option>
                <option value="SENT">Envoyé</option>
              </select>
            </label>
          </div>

          <p className="text-xs text-slate-400">
            Aucun email n&apos;est envoyé : tu télécharges le PDF depuis la liste
            des devis et tu l&apos;envoies toi-même.
          </p>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer le devis"}
          </button>
        </form>
      </main>
    </div>
  );
}
