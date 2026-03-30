"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function CreateInvoiceButton({ paymentId }: { paymentId: number }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleCreate() {
    setLoading(true);
    const res = await fetch("/api/admin/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentId }),
    });

    if (res.ok) {
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <button
      type="button"
      onClick={handleCreate}
      disabled={loading}
      className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14] disabled:opacity-50"
    >
      {loading ? "..." : "Créer facture"}
    </button>
  );
}

export function DownloadInvoiceButton({ invoiceId }: { invoiceId: number }) {
  return (
    <a
      href={`/api/admin/invoices/${invoiceId}/pdf`}
      target="_blank"
      className="rounded-full border border-[#5ce1ff40] px-3 py-1 text-xs text-[#5ce1ff] transition hover:bg-[#5ce1ff14]"
    >
      PDF
    </a>
  );
}
