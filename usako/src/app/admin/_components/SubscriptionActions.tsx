"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  subscriptionId: number;
  status: "ACTIVE" | "PAUSED" | "CANCELLED";
  late: boolean;
  /** Lien mailto pre-rempli : la relance s'ouvre dans la messagerie, rien n'est envoye. */
  reminderHref: string;
  dueLabel: string;
  amountLabel: string;
  onDone?: () => void;
};

export function SubscriptionActions({
  subscriptionId,
  status,
  late,
  reminderHref,
  dueLabel,
  amountLabel,
  onDone,
}: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function done() {
    if (onDone) onDone();
    else router.refresh();
  }

  async function call(path: string, body?: object) {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/admin/subscriptions/${subscriptionId}${path}`, {
      method: path ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body ?? {}),
    });
    if (res.ok) {
      done();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Une erreur est survenue.");
    }
    setBusy(false);
  }

  function markPaid() {
    if (
      !confirm(
        `Marquer payée l'échéance du ${dueLabel} (${amountLabel}) ? Une facture payée sera créée, sans email au client.`,
      )
    ) {
      return;
    }
    call("/pay");
  }

  function remind() {
    // On note la relance dans l'historique, sans attendre la reponse pour
    // ne pas bloquer l'ouverture de la messagerie.
    fetch(`/api/admin/subscriptions/${subscriptionId}/reminder`, {
      method: "POST",
    }).catch(() => {});
    window.location.href = reminderHref;
  }

  function changeStatus(next: "ACTIVE" | "CANCELLED") {
    const message =
      next === "CANCELLED"
        ? "Résilier cet abonnement ? Il ne sera plus suivi chaque mois."
        : "Réactiver cet abonnement ?";
    if (!confirm(message)) return;
    call("", { status: next });
  }

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {status === "ACTIVE" && late && (
        <button
          type="button"
          onClick={remind}
          className="rounded-full border border-rose-400/40 px-3 py-1 text-xs text-rose-300 transition hover:bg-rose-500/10"
        >
          Relancer
        </button>
      )}
      {status === "ACTIVE" && (
        <button
          type="button"
          onClick={markPaid}
          disabled={busy}
          className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14] disabled:opacity-50"
        >
          {busy ? "..." : "Marquer payé"}
        </button>
      )}
      {status === "ACTIVE" ? (
        <button
          type="button"
          onClick={() => changeStatus("CANCELLED")}
          disabled={busy}
          className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400 transition hover:border-rose-500/30 hover:text-rose-300 disabled:opacity-50"
        >
          Résilier
        </button>
      ) : (
        <button
          type="button"
          onClick={() => changeStatus("ACTIVE")}
          disabled={busy}
          className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-[#5ce1ff55] disabled:opacity-50"
        >
          Réactiver
        </button>
      )}
      {error && <p className="w-full text-right text-xs text-rose-400">{error}</p>}
    </div>
  );
}
