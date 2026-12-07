"use client";

import { useState, useEffect, useCallback, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  OFFERS,
  TVA_MENTION,
  formatDateFr,
  formatEuros,
  reminderMailto,
  subscriptionBadge,
  type OfferCode,
  type SubscriptionBadge,
} from "../../../../lib/billing";
import { SubscriptionActions } from "../../_components/SubscriptionActions";
import {
  QuoteActions,
  QuoteStatusSelect,
} from "../../_components/QuoteActions";

type Payment = {
  id: number;
  amount: number;
  description: string;
  email: string;
  method: "STRIPE" | "VIREMENT";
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

type Quote = {
  id: number;
  number: string;
  amount: number;
  status: string;
  description: string | null;
  issuedAt: string;
  invoiceId: number | null;
};

type Subscription = {
  id: number;
  offer: OfferCode;
  monthlyAmount: number;
  status: "ACTIVE" | "PAUSED" | "CANCELLED";
  startDate: string;
  nextDueDate: string;
  lastPaidAt: string | null;
};

type ClientEvent = {
  id: number;
  type: string;
  message: string;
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
  offer: OfferCode | null;
  domain: string | null;
  gaAccess: boolean;
  gscAccess: boolean;
  createdAt: string;
  projects: Project[];
  invoices: Invoice[];
  payments: Payment[];
  quotes: Quote[];
  subscriptions: Subscription[];
  events: ClientEvent[];
};

type HistoryItem = { key: string; date: Date; text: string };

const badgeStyles: Record<SubscriptionBadge, { label: string; cls: string }> = {
  PAID: { label: "Payé ce mois", cls: "bg-emerald-500/20 text-emerald-300" },
  LATE: { label: "En retard", cls: "bg-rose-500/20 text-rose-300" },
  UPCOMING: { label: "À venir", cls: "bg-blue-500/20 text-blue-300" },
  PAUSED: { label: "Suspendu", cls: "bg-white/10 text-slate-300" },
  CANCELLED: { label: "Résilié", cls: "bg-white/10 text-slate-400" },
};

/**
 * Historique : le journal (relances, acces, devis, abonnements) complete par
 * ce qui existait avant lui (creation de la fiche, factures, paiements Stripe).
 * Une facture deja citee dans le journal n'est pas repetee.
 */
function buildHistory(client: Client): HistoryItem[] {
  const items: HistoryItem[] = client.events.map((e) => ({
    key: `e${e.id}`,
    date: new Date(e.createdAt),
    text: e.message,
  }));
  const journal = client.events.map((e) => e.message).join("\n");

  for (const inv of client.invoices) {
    if (journal.includes(inv.number)) continue;
    items.push({
      key: `i${inv.id}`,
      date: new Date(inv.createdAt),
      text: `Facture ${inv.number} émise (${formatEuros(inv.amount)})`,
    });
  }
  for (const pay of client.payments) {
    if (pay.method !== "STRIPE") continue;
    items.push({
      key: `p${pay.id}`,
      date: new Date(pay.createdAt),
      text: `Paiement Stripe reçu (${formatEuros(pay.amount)}) : ${pay.description}`,
    });
  }
  items.push({
    key: "created",
    date: new Date(client.createdAt),
    text: "Fiche client créée",
  });

  return items.sort((a, b) => b.date.getTime() - a.date.getTime());
}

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

  const load = useCallback(() => {
    return fetch(`/api/admin/clients/${id}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setClient)
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!client) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    const form = new FormData(e.currentTarget);
    const offer = form.get("offer");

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
        offer: offer ? offer : null,
        domain: form.get("domain") ?? "",
        gaAccess: form.get("gaAccess") === "on",
        gscAccess: form.get("gscAccess") === "on",
      }),
    });

    if (res.ok) {
      await load();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError("Erreur lors de la sauvegarde.");
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirm("Supprimer ce client et toutes ses données ?")) return;

    const res = await fetch(`/api/admin/clients/${id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin");
    } else {
      setError(
        "Suppression impossible : ce client a des factures ou des devis, qui doivent être conservés.",
      );
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]";
  const checkboxClass =
    "h-4 w-4 rounded border-white/10 bg-white/[0.04] text-[#5ce1ff] focus:ring-[#5ce1ff33]";
  const headRow =
    "border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70";
  const bodyRow =
    "border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]";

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
    SENT: { label: "Non payée", cls: "bg-rose-500/20 text-rose-300" },
    CANCELLED: { label: "Annulée", cls: "bg-white/10 text-slate-400" },
  };

  const invoiceNumbers = new Map(client.invoices.map((i) => [i.id, i.number]));
  const history = buildHistory(client);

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
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
            fiche client
          </p>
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
              Entreprise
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

          <label className="block space-y-2 text-sm text-slate-300">
            Adresse
            <input
              name="address"
              defaultValue={client.address ?? ""}
              className={inputClass}
            />
          </label>

          <h2 className="pt-2 text-lg font-semibold text-white">Offre et accès</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Offre
              <select
                name="offer"
                defaultValue={client.offer ?? ""}
                className={inputClass}
              >
                <option value="">Aucune</option>
                {(Object.keys(OFFERS) as OfferCode[]).map((code) => (
                  <option key={code} value={code}>
                    {OFFERS[code].label} ({formatEuros(OFFERS[code].monthlyAmount)}/mois)
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Domaine
              <input
                name="domain"
                placeholder="exemple.fr"
                defaultValue={client.domain ?? ""}
                className={inputClass}
              />
            </label>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
              <input
                type="checkbox"
                name="gaAccess"
                defaultChecked={client.gaAccess}
                className={checkboxClass}
              />
              Accès Google Analytics reçu
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200">
              <input
                type="checkbox"
                name="gscAccess"
                defaultChecked={client.gscAccess}
                className={checkboxClass}
              />
              Accès Google Search Console reçu
            </label>
          </div>

          <label className="block space-y-2 text-sm text-slate-300">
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

        {/* Subscriptions */}
        {client.subscriptions.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Abonnements</h2>
            <div className="space-y-3">
              {client.subscriptions.map((sub) => {
                const due = new Date(sub.nextDueDate);
                const badge = subscriptionBadge({
                  status: sub.status,
                  nextDueDate: due,
                  lastPaidAt: sub.lastPaidAt ? new Date(sub.lastPaidAt) : null,
                });
                return (
                  <div
                    key={sub.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#5ce1ff14] px-2 py-0.5 text-xs text-[#5ce1ff]">
                          {OFFERS[sub.offer].label}
                        </span>
                        <span className="text-sm text-white">
                          {formatEuros(sub.monthlyAmount)}/mois
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${badgeStyles[badge].cls}`}
                        >
                          {badgeStyles[badge].label}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        Depuis le {formatDateFr(new Date(sub.startDate))}, prochaine
                        échéance le {formatDateFr(due)}
                      </p>
                    </div>
                    <SubscriptionActions
                      subscriptionId={sub.id}
                      status={sub.status}
                      late={badge === "LATE"}
                      dueLabel={formatDateFr(due)}
                      amountLabel={formatEuros(sub.monthlyAmount)}
                      reminderHref={reminderMailto({
                        email: client.email,
                        name: client.name,
                        offerLabel: OFFERS[sub.offer].label,
                        amount: sub.monthlyAmount,
                        dueDate: due,
                      })}
                      onDone={load}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Quotes */}
        {client.quotes.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Devis</h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[600px] text-sm">
                <thead>
                  <tr className={headRow}>
                    <th className="px-4 py-3">N°</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {client.quotes.map((q) => (
                    <tr key={q.id} className={bodyRow}>
                      <td className="px-4 py-3 font-medium text-white">{q.number}</td>
                      <td className="px-4 py-3">
                        {formatDateFr(new Date(q.issuedAt))}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-white">
                        {formatEuros(q.amount)}
                      </td>
                      <td className="px-4 py-3">
                        <QuoteStatusSelect
                          quoteId={q.id}
                          status={q.status}
                          invoiced={q.invoiceId !== null}
                          onDone={load}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <QuoteActions
                          quoteId={q.id}
                          status={q.status}
                          invoiceNumber={
                            q.invoiceId ? (invoiceNumbers.get(q.invoiceId) ?? null) : null
                          }
                          onDone={load}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Projects */}
        {client.projects.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-white">Projets</h2>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className={headRow}>
                    <th className="px-4 py-3">Titre</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {client.projects.map((p) => (
                    <tr key={p.id} className={bodyRow}>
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
            <div>
              <h2 className="text-lg font-semibold text-white">Factures</h2>
              <p className="mt-1 text-xs text-slate-400">{TVA_MENTION}</p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className={headRow}>
                    <th className="px-4 py-3">N°</th>
                    <th className="px-4 py-3">Statut</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3 text-right">PDF</th>
                  </tr>
                </thead>
                <tbody>
                  {client.invoices.map((inv) => (
                    <tr key={inv.id} className={bodyRow}>
                      <td className="px-4 py-3 font-medium text-white">
                        {inv.number}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${statusLabels[inv.status]?.cls}`}
                        >
                          {inv.status === "DRAFT"
                            ? "Brouillon"
                            : statusLabels[inv.status]?.label}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-white">
                        {formatEuros(inv.amount)}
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
            <div className="overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className={headRow}>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Motif</th>
                    <th className="px-4 py-3 text-right">Montant</th>
                  </tr>
                </thead>
                <tbody>
                  {client.payments.map((pay) => (
                    <tr key={pay.id} className={bodyRow}>
                      <td className="px-4 py-3">
                        {new Date(pay.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-3 text-slate-300/70">
                        {pay.description}
                        {pay.method === "VIREMENT" && (
                          <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-300">
                            Virement
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-white">
                        {formatEuros(pay.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* History */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Historique</h2>
          <ol className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10">
            {history.map((item) => (
              <li key={item.key} className="flex gap-4 px-4 py-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#5ce1ff]" />
                <div>
                  <p className="text-xs text-slate-400">{formatDateFr(item.date)}</p>
                  <p className="text-sm text-slate-200">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  );
}
