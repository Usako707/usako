"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function PaymentLinkForm({ baseUrl }: { baseUrl: string }) {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [validityDays, setValidityDays] = useState("30");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setCreated(null);

    const res = await fetch("/api/admin/payment-links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description,
        clientName: clientName || undefined,
        amount: amount || undefined,
        validityDays: Number(validityDays) || 30,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Une erreur est survenue.");
      return;
    }

    setCreated(`${baseUrl}/paiement?ref=${data.token}`);
    setDescription("");
    setClientName("");
    setAmount("");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm text-slate-300">
          Prestation <span className="text-red-400">*</span>
        </label>
        <input
          required
          maxLength={150}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optimisation du referencement de bonplomb.fr"
          className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none"
        />
        <p className="text-xs text-slate-400">
          Ce texte figurera tel quel sur la facture.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2 sm:col-span-1">
          <label className="text-sm text-slate-300">Client</label>
          <input
            maxLength={100}
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Facultatif"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">Montant imposé</label>
          <input
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Prix libre"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none"
          />
          <p className="text-xs text-slate-400">Vide = le client choisit.</p>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">Validité (jours)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={validityDays}
            onChange={(e) => setValidityDays(e.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white focus:border-[#5ce1ff66] focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-full border border-[#5ce1ff66] bg-[#5ce1ff14] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5ce1ff26] disabled:opacity-50"
      >
        {loading ? "Création..." : "Créer le lien"}
      </button>

      {created && (
        <div className="space-y-2 rounded-2xl border border-[#5ce1ff33] bg-[#5ce1ff0d] p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Lien à envoyer au client
          </p>
          <code className="block break-all text-sm text-[#5ce1ff]">
            {created}
          </code>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(created);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-300 transition hover:border-[#5ce1ff55] hover:text-white"
          >
            {copied ? "Copié" : "Copier"}
          </button>
        </div>
      )}
    </form>
  );
}
