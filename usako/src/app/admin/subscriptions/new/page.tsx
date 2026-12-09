"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { OFFERS, formatEuros, type OfferCode } from "../../../../lib/billing";

type ClientOption = { id: number; name: string | null; email: string };

export default function NewSubscriptionPage() {
  const router = useRouter();
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [offer, setOffer] = useState<OfferCode>("ESSENTIEL");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);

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

    const res = await fetch("/api/admin/subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: Number(form.get("clientId")),
        offer,
        startDate: form.get("startDate"),
        nextDueDate: form.get("nextDueDate"),
        stripeSubscriptionId: form.get("stripeSubscriptionId"),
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
      <main className="mx-auto max-w-lg space-y-8">
        <header className="space-y-2">
          <Link
            href="/admin"
            className="text-sm text-[#5ce1ff] transition hover:text-[#7fe7ff]"
          >
            &larr; Retour au tableau de bord
          </Link>
          <h1 className="text-2xl font-semibold text-white">Nouvel abonnement</h1>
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

          <div className="space-y-2 text-sm text-slate-300">
            Offre *
            <div className="grid gap-3 sm:grid-cols-2">
              {(Object.keys(OFFERS) as OfferCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setOffer(code)}
                  className={`rounded-2xl border px-4 py-3 text-left transition ${
                    offer === code
                      ? "border-[#5ce1ff66] bg-[#5ce1ff14] text-white"
                      : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-[#5ce1ff55]"
                  }`}
                >
                  <span className="block font-semibold">{OFFERS[code].label}</span>
                  <span className="text-xs text-slate-400">
                    {formatEuros(OFFERS[code].monthlyAmount)}/mois
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2 text-sm text-slate-300">
              Début *
              <input
                type="date"
                name="startDate"
                required
                defaultValue={today}
                className={inputClass}
              />
            </label>
            <label className="block space-y-2 text-sm text-slate-300">
              Première échéance
              <input type="date" name="nextDueDate" className={inputClass} />
            </label>
          </div>
          <p className="text-xs text-slate-400">
            Sans date, la première échéance tombe le jour du début. Les suivantes
            reviennent chaque mois au même jour.
          </p>

          <label className="block space-y-2 text-sm text-slate-300">
            Identifiant d&apos;abonnement Stripe (facultatif)
            <input
              name="stripeSubscriptionId"
              placeholder="sub_..."
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer l'abonnement"}
          </button>
        </form>
      </main>
    </div>
  );
}
