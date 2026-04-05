"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";

export function ImageUpload({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue?: string;
}) {
  const [url, setUrl] = useState(defaultValue || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      setUrl(data.url);
    } else {
      setError("Échec de l'upload.");
    }
    setUploading(false);
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={url} />

      {url && (
        <div className="relative h-40 overflow-hidden rounded-2xl border border-white/10">
          <Image
            src={url}
            alt="Aperçu"
            fill
            className="object-cover"
            unoptimized
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-black/80"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <label
        className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-4 text-sm text-slate-400 transition hover:border-[#5ce1ff55] hover:text-slate-300 ${
          uploading ? "opacity-50" : ""
        }`}
      >
        <Upload className="h-4 w-4" />
        {uploading ? "Upload en cours..." : url ? "Changer l'image" : "Choisir une image"}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>

      {error && <p className="text-xs text-rose-400">{error}</p>}
    </div>
  );
}
