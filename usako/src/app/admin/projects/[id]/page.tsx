"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Project = {
  id: number;
  title: string;
  slug: string;
  summary: string | null;
  status: string;
  clientId: number | null;
  createdAt: string;
};

type ClientOption = { id: number; name: string | null; email: string };

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/projects/${id}`).then((r) => r.json()),
      fetch("/api/admin/clients").then((r) => r.json()),
    ]).then(([proj, cls]) => {
      setProject(proj);
      setClients(cls);
      setLoading(false);
    });
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!project) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    const form = new FormData(e.currentTarget);

    const res = await fetch(`/api/admin/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        summary: form.get("summary"),
        status: form.get("status"),
        clientId: Number(form.get("clientId")),
      }),
    });

    if (res.ok) {
      const updated = await res.json();
      setProject(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      const data = await res.json();
      setError(data.error || "Erreur lors de la sauvegarde.");
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirm("Supprimer ce projet ?")) return;

    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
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

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-300/70">Projet introuvable.</p>
      </div>
    );
  }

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
            Modifier le projet
          </h1>
        </header>

        {success && (
          <div className="rounded-2xl border border-[#5ce1ff55] bg-[#5ce1ff12] px-5 py-3 text-sm text-[#d9f7ff]">
            Projet sauvegardé !
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <label className="space-y-2 text-sm text-slate-300">
            Titre *
            <input
              name="title"
              defaultValue={project.title}
              required
              className={inputClass}
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Client
            <select
              name="clientId"
              defaultValue={project.clientId ?? ""}
              className={inputClass}
            >
              <option value="">Aucun client</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name || c.email} {c.name ? `(${c.email})` : ""}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Statut
            <select
              name="status"
              defaultValue={project.status}
              className={inputClass}
            >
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
              rows={4}
              defaultValue={project.summary ?? ""}
              placeholder="Description du projet..."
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

        <div className="text-xs text-slate-400/60">
          Créé le{" "}
          {new Date(project.createdAt).toLocaleDateString("fr-FR")} · Slug : {project.slug}
        </div>
      </main>
    </div>
  );
}
