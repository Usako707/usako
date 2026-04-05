"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ImageUpload } from "../../_components/ImageUpload";

type Work = {
  id: number;
  brand: string;
  title: string;
  description: string;
  tags: string;
  imageSrc: string | null;
  link: string | null;
  visible: boolean;
  position: number;
};

export default function EditWorkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [work, setWork] = useState<Work | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch("/api/admin/works")
      .then((r) => r.json())
      .then((works: Work[]) => {
        setWork(works.find((w) => w.id === parseInt(id)) ?? null);
        setLoading(false);
      });
  }, [id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!work) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/admin/works", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: work.id,
        brand: form.get("brand"),
        title: form.get("title"),
        description: form.get("description"),
        tags: form.get("tags"),
        imageSrc: form.get("imageSrc") || null,
        link: form.get("link") || null,
        visible: form.get("visible") === "on",
      }),
    });

    if (res.ok) {
      const updated = await res.json();
      setWork(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError("Erreur lors de la sauvegarde.");
    }
    setSaving(false);
  }

  async function handleDelete() {
    if (!confirm("Supprimer cette réalisation ?")) return;

    await fetch("/api/admin/works", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: parseInt(id) }),
    });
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

  if (!work) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-300/70">Réalisation introuvable.</p>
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
            Modifier la réalisation
          </h1>
        </header>

        {success && (
          <div className="rounded-2xl border border-[#5ce1ff55] bg-[#5ce1ff12] px-5 py-3 text-sm text-[#d9f7ff]">
            Sauvegardé !
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Label
              <input
                name="brand"
                defaultValue={work.brand}
                required
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Titre
              <input
                name="title"
                defaultValue={work.title}
                required
                className={inputClass}
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Description
            <textarea
              name="description"
              rows={3}
              defaultValue={work.description}
              required
              className={inputClass}
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Tags (séparés par des virgules)
            <input
              name="tags"
              defaultValue={work.tags}
              className={inputClass}
            />
          </label>

          <div className="space-y-2">
            <p className="text-sm text-slate-300">Image</p>
            <ImageUpload name="imageSrc" defaultValue={work.imageSrc ?? ""} />
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Lien vers le site
            <input
              name="link"
              defaultValue={work.link ?? ""}
              placeholder="https://monsite.fr"
              className={inputClass}
            />
          </label>

          <label className="flex items-center gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              name="visible"
              defaultChecked={work.visible}
              className="h-4 w-4 rounded border-white/10 bg-white/[0.04] text-[#5ce1ff] focus:ring-[#5ce1ff33]"
            />
            Visible sur le site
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
      </main>
    </div>
  );
}
