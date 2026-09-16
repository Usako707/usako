"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Settings } from "lucide-react";

export function AdminLink() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Route dediee qui repond toujours 200. Interroger une vraie route
    // d'administration renverrait 401 aux visiteurs, ce qui inscrit une erreur
    // dans leur console a chaque page.
    fetch("/api/admin/session")
      .then((r) => (r.ok ? r.json() : { admin: false }))
      .then((data) => setIsAdmin(Boolean(data.admin)))
      .catch(() => {});
  }, []);

  if (!isAdmin) return null;

  return (
    <Link
      href="/admin"
      className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
      title="Administration"
    >
      <Settings className="h-4 w-4" />
    </Link>
  );
}
