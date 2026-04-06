"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Settings } from "lucide-react";

export function AdminLink() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if admin cookie exists by trying to access an admin endpoint
    fetch("/api/admin/clients", { method: "GET" })
      .then((r) => {
        if (r.ok) setIsAdmin(true);
      })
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
