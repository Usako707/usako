"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type ClientOption = { id: number; name: string | null; email: string };

export default function NewInvoicePage() {
  const router = useRouter();
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sendEmail, setSendEmail] = useState(true);

  useEffect(() => {
    fetch("/api/admin/clients")
      .then((r) => r.json())
      .then(setClients);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);
    const amount = parseFloat(form.get("amount") as string);

    if (!amount || amount <= 0) {
      setError("Le montant doit être supérieur à 0.");
      setLoading(false);
      return;
    }

    const res = await fetch("/api/admin/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: Number(form.get("clientId")),
        description: form.get("description"),
        amount: Math.round(amount * 100),
        status: form.get("status"),
        sendEmail,
      }),
    });

    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json();
      setError(data.error || "Une erreur est survenue.");
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]";

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-lg space-y-8">
        <header className="space-y-2">
          <Link
            href="/admin"
            className="text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            &larr; Retour au tableau de bord
          </Link>
          <h1 className="text-2xl font-semibold text-white">
            Nouvelle facture
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <label className="space-y-2 text-sm text-slate-300">
            Client *
            <select
              name="clientId"
              required
              defaultValue=""
              className={inputClass}
            >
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

          <label className="space-y-2 text-sm text-slate-300">
            Description *
            <input
              name="description"
              placeholder="Site vitrine 5 pages, Pack Support Light..."
              required
              className={inputClass}
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Montant TTC (€) *
            <div className="relative">
              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                required
                className={`${inputClass} pr-10`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                €
              </span>
            </div>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Statut
            <select name="status" defaultValue="SENT" className={inputClass}>
              <option value="DRAFT">Brouillon</option>
              <option value="SENT">Envoyée</option>
              <option value="PAID">Payée</option>
            </select>
          </label>

          <label className="flex items-center gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={sendEmail}
              onChange={(e) => setSendEmail(e.target.checked)}
              className="h-4 w-4 rounded border-white/10 bg-white/[0.04] text-[#5ce1ff] focus:ring-[#5ce1ff33]"
            />
            Envoyer la facture par email au client
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer la facture"}
          </button>
        </form>
      </main>
    </div>
  );
}
