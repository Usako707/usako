import Link from "next/link";
import { Home, Mail, User } from "lucide-react";
import { AdminLink } from "./AdminLink";

export function HomeHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-sm">
      <Link href="/" className="flex items-center gap-2 transition hover:opacity-80">
        <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#5ce1ff] text-sm font-bold text-slate-950">
          U
        </div>
        <div className="text-sm uppercase tracking-[0.2em] text-slate-300/90">
          Usako
        </div>
      </Link>
      <nav className="flex items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-1 text-xs uppercase tracking-[0.12em] text-slate-300/80 md:flex">
          <Link
            href="/offres"
            className="rounded-full px-2.5 py-1.5 transition hover:text-[#5ce1ff]"
          >
            Offres
          </Link>
          <Link
            href="/realisations"
            className="rounded-full px-2.5 py-1.5 transition hover:text-[#5ce1ff]"
          >
            Réalisations
          </Link>
        </div>
        <Link
          href="/"
          className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
          title="Accueil"
        >
          <Home className="h-4 w-4" />
        </Link>
        <Link
          href="/a-propos"
          className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
          title="À propos"
        >
          <User className="h-4 w-4" />
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
          title="Contact"
        >
          <Mail className="h-4 w-4" />
        </Link>
        <AdminLink />
      </nav>
    </header>
  );
}
