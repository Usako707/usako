"use client";

import { useRouter } from "next/navigation";

const statusLabels: Record<string, { label: string; class: string }> = {
  DRAFT: { label: "Brouillon", class: "bg-white/10 text-slate-300" },
  ACTIVE: { label: "En cours", class: "bg-blue-500/20 text-blue-300" },
  COMPLETED: { label: "Terminé", class: "bg-emerald-500/20 text-emerald-300" },
  ARCHIVED: { label: "Archivé", class: "bg-white/10 text-slate-400" },
};

export function ProjectStatusSelect({
  projectId,
  currentStatus,
}: {
  projectId: number;
  currentStatus: string;
}) {
  const router = useRouter();

  async function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    await fetch("/api/admin/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: projectId, status: e.target.value }),
    });
    router.refresh();
  }

  const current = statusLabels[currentStatus];

  return (
    <select
      value={currentStatus}
      onChange={handleChange}
      className={`rounded-full border-0 px-2 py-1 text-xs ${current.class} cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]`}
    >
      {Object.entries(statusLabels).map(([value, { label }]) => (
        <option key={value} value={value} className="bg-[#0b1424] text-white">
          {label}
        </option>
      ))}
    </select>
  );
}
