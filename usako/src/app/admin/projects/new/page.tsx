"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type ClientOption = { id: number; name: string | null; email: string };

export default function NewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clients, setClients] = useState<ClientOption[]>([]);

  useEffect(() => {
    fetch("/api/admin/clients")
      .then((r) => r.json())
      .then(setClients)
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        summary: form.get("summary"),
        clientId: Number(form.get("clientId")),
        status: form.get("status"),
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
          <h1 className="text-2xl font-semibold text-white">Nouveau projet</h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <label className="space-y-2 text-sm text-slate-300">
            Titre du projet *
            <input
              name="title"
              placeholder="Site vitrine - Mon Client"
              required
              className={inputClass}
            />
          </label>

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
            Statut
            <select name="status" defaultValue="DRAFT" className={inputClass}>
              <option value="DRAFT">Brouillon</option>
              <option value="ACTIVE">En cours</option>
              <option value="COMPLETED">Terminé</option>
              <option value="ARCHIVED">Archivé</option>
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Description
            <textarea
              name="summary"
              rows={3}
              placeholder="Landing page Next.js, 3 pages, formulaire contact..."
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer le projet"}
          </button>
        </form>
      </main>
    </div>
  );
}
