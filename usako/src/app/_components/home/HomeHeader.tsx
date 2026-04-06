import Link from "next/link";
import { cookies } from "next/headers";
import { Home, Mail, Settings, User } from "lucide-react";

async function isAdmin() {
  const cookieStore = await cookies();
  return !!cookieStore.get("admin-token")?.value;
}

export async function HomeHeader() {
  const admin = await isAdmin();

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
      <nav className="flex items-center gap-3">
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
        {admin && (
          <Link
            href="/admin"
            className="rounded-full border border-white/10 p-1.5 text-slate-400 transition hover:border-[#5ce1ff55] hover:text-[#5ce1ff]"
            title="Administration"
          >
            <Settings className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </header>
  );
}
