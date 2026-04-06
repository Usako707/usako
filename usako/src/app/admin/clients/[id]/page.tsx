"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Payment = {
  id: number;
  amount: number;
  description: string;
  email: string;
  createdAt: string;
};

type Invoice = {
  id: number;
  number: string;
  amount: number;
  status: string;
  description: string | null;
  createdAt: string;
};

type Project = {
  id: number;
  title: string;
  status: string;
  createdAt: string;
};

type Client = {
  id: number;
  name: string | null;
  email: string;
  company: string | null;
  phone: string | null;
  address: string | null;
  notes: string | null;
  stripeId: string | null;
  createdAt: string;
  projects: Project[];
  invoices: Invoice[];
  payments: Payment[];
};

export default function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch(`/api/admin/clients/${id}`)
      .then((r) => r.json())
      .then(setClient)
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!client) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    const form = new FormData(e.currentTarget);

    const res = await fetch(`/api/admin/clients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        company: form.get("company"),
        phone: form.get("phone"),
        address: form.get("address"),
        notes: form.get("notes"),
      }),
    });

    if (res.ok) {
      const updated = await res.json();
      setClient({ ...client, ...updated });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError("Erreur lors de la sauvegarde.");
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirm("Supprimer ce client et toutes ses données ?")) return;

    await fetch(`/api/admin/clients/${id}`, { method: "DELETE" });
    router.push("/admin");
  }

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-300/70">Chargement...</p>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-300/70">Client introuvable.</p>
      </div>
    );
  }

  const statusLabels: Record<string, { label: string; cls: string }> = {
    DRAFT: { label: "Brouillon", cls: "bg-white/10 text-slate-300" },
    ACTIVE: { label: "En cours", cls: "bg-blue-500/20 text-blue-300" },
    COMPLETED: { label: "Terminé", cls: "bg-emerald-500/20 text-emerald-300" },
    ARCHIVED: { label: "Archivé", cls: "bg-white/10 text-slate-400" },
    PAID: { label: "Payée", cls: "bg-emerald-500/20 text-emerald-300" },
    SENT: { label: "Envoyée", cls: "bg-amber-500/20 text-amber-300" },
    CANCELLED: { label: "Annulée", cls: "bg-rose-500/20 text-rose-300" },
  };

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-2">
          <Link
            href="/admin"
            className="text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            &larr; Retour au tableau de bord
          </Link>
          <h1 className="text-2xl font-semibold text-white">
            {client.name || client.email}
          </h1>
          <p className="text-sm text-slate-300/70">
            Client depuis le{" "}
            {new Date(client.createdAt).toLocaleDateString("fr-FR")}
            {client.stripeId && (
              <>
                {" - "}
                <span className="font-mono text-xs text-slate-400">
                  {client.stripeId}
                </span>
              </>
            )}
          </p>
        </header>

        {success && (
          <div className="rounded-2xl border border-[#5ce1ff55] bg-[#5ce1ff12] px-5 py-3 text-sm text-[#d9f7ff]">
            Client sauvegardé !
          </div>
        )}

        {/* Edit form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <h2 className="text-lg font-semibold text-white">Informations</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Nom
              <input
                name="name"
                defaultValue={client.name ?? ""}
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Email *
              <input
                name="email"
                type="email"
                defaultValue={client.email}
                required
                className={inputClass}
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Société
              <input
                name="company"
                defaultValue={client.company ?? ""}
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Téléphone
              <input
                name="phone"
                type="tel"
                defaultValue={client.phone ?? ""}
                className={inputClass}
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Adresse
            <input
              name="address"
              defaultValue={client.address ?? ""}
              className={inputClass}
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Notes
            <textarea
              name="notes"
              rows={3}
              defaultValue={client.notes ?? ""}
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-full border border-rose-500/30 px-4 py-2 text-sm text-rose-400 transition hover:bg-rose-500/10"
            >
              Supprimer
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#5ce1ff] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
            >
              {saving ? "Sauvegarde..." : "Sauvegarder"}
            </button>
          </div>
        </form>

        {/* Projects */}
        {client.projects.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Projets</h2>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                    <th className="px-4 py-3">Titre</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {client.projects.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3">
                        <Link
                          href={`/admin/projects/${p.id}`}
                          className="text-white underline underline-offset-2 decoration-white/20 hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                        >
                          {p.title}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${statusLabels[p.status]?.cls}`}
                        >
                          {statusLabels[p.status]?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {new Date(p.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Invoices */}
        {client.invoices.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Factures</h2>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                    <th className="px-4 py-3">N°</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {client.invoices.map((inv) => (
                    <tr
                      key={inv.id}
                      className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3 font-medium text-white">
                        {inv.number}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${statusLabels[inv.status]?.cls}`}
                        >
                          {statusLabels[inv.status]?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-white">
                        {(inv.amount / 100).toFixed(2)} €
                      </td>
                      <td className="px-4 py-3">
                        {new Date(inv.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <a
                          href={`/api/admin/invoices/${inv.id}/pdf`}
                          target="_blank"
                          className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14]"
                        >
                          PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Payments */}
        {client.payments.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Paiements</h2>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Motif</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  {client.payments.map((pay) => (
                    <tr
                      key={pay.id}
                      className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                    >
                      <td className="px-4 py-3">
                        {new Date(pay.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-3 text-slate-300/70">
                        {pay.description}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-white">
                        {(pay.amount / 100).toFixed(2)} €
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
