"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ImageUpload } from "../../_components/ImageUpload";

export default function NewWorkPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = new FormData(e.currentTarget);

    const res = await fetch("/api/admin/works", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: form.get("brand"),
        title: form.get("title"),
        description: form.get("description"),
        tags: form.get("tags"),
        imageSrc: form.get("imageSrc"),
        link: form.get("link"),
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
          <h1 className="text-2xl font-semibold text-white">
            Nouvelle réalisation
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          className="glass-card space-y-5 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Label *
              <input
                name="brand"
                placeholder="Projet 01"
                required
                className={inputClass}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Titre *
              <input
                name="title"
                placeholder="Site vitrine · Next.js"
                required
                className={inputClass}
              />
            </label>
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Description *
            <textarea
              name="description"
              rows={3}
              placeholder="Expérience immersive, chargement rapide..."
              required
              className={inputClass}
            />
          </label>

          <label className="space-y-2 text-sm text-slate-300">
            Tags (séparés par des virgules)
            <input
              name="tags"
              placeholder="Design, Dev, IA"
              className={inputClass}
            />
          </label>

          <div className="space-y-2">
            <p className="text-sm text-slate-300">Image</p>
            <ImageUpload name="imageSrc" />
          </div>

          <label className="space-y-2 text-sm text-slate-300">
            Lien vers le site
            <input
              name="link"
              placeholder="https://monsite.fr"
              className={inputClass}
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff] disabled:opacity-50"
          >
            {loading ? "Création..." : "Créer la réalisation"}
          </button>
        </form>
      </main>
    </div>
  );
}
