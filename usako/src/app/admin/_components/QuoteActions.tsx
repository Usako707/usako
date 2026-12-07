"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export const quoteStatusLabels: Record<string, { label: string; cls: string }> = {
  DRAFT: { label: "Brouillon", cls: "bg-white/10 text-slate-300" },
  SENT: { label: "Envoyé", cls: "bg-amber-500/20 text-amber-300" },
  ACCEPTED: { label: "Accepté", cls: "bg-emerald-500/20 text-emerald-300" },
  REFUSED: { label: "Refusé", cls: "bg-rose-500/20 text-rose-300" },
};

export function QuoteStatusSelect({
  quoteId,
  status,
  invoiced,
  onDone,
}: {
  quoteId: number;
  status: string;
  invoiced: boolean;
  onDone?: () => void;
}) {
  const router = useRouter();
  const current = quoteStatusLabels[status] ?? quoteStatusLabels.DRAFT;

  if (invoiced) {
    return (
      <span className={`rounded-full px-2 py-1 text-xs ${current.cls}`}>
        {current.label}
      </span>
    );
  }

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    await fetch(`/api/admin/quotes/${quoteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: e.target.value }),
    });
    if (onDone) onDone();
    else router.refresh();
  }

  return (
    <select
      value={status}
      onChange={handleChange}
      className={`cursor-pointer rounded-full border-0 px-2 py-1 text-xs ${current.cls} focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]`}
    >
      {Object.entries(quoteStatusLabels).map(([value, { label }]) => (
        <option key={value} value={value} className="bg-[#0b1424] text-white">
          {label}
        </option>
      ))}
    </select>
  );
}

export function QuoteActions({
  quoteId,
  status,
  invoiceNumber,
  onDone,
}: {
  quoteId: number;
  status: string;
  invoiceNumber: string | null;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function toInvoice() {
    if (
      !confirm(
        "Créer la facture à partir de ce devis ? Elle sera marquée envoyée, non payée, sans email au client.",
      )
    ) {
      return;
    }
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/admin/quotes/${quoteId}/invoice`, {
      method: "POST",
    });
    if (res.ok) {
      if (onDone) onDone();
      else router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Une erreur est survenue.");
    }
    setBusy(false);
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <a
        href={`/api/admin/quotes/${quoteId}/pdf`}
        target="_blank"
        className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14]"
      >
        PDF
      </a>
      {invoiceNumber ? (
        <span className="text-xs text-slate-400">Facture {invoiceNumber}</span>
      ) : (
        (status === "ACCEPTED" || status === "SENT") && (
          <button
            type="button"
            onClick={toInvoice}
            disabled={busy}
            className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14] disabled:opacity-50"
          >
            {busy ? "..." : "Transformer en facture"}
          </button>
        )
      )}
      {error && <p className="w-full text-right text-xs text-rose-400">{error}</p>}
    </div>
  );
}
