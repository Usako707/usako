import Link from "next/link";

export function HomeHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur-sm">
      <Link href="/" className="flex items-center gap-2 transition hover:opacity-80">
        <div className="h-9 w-9 rounded-2xl bg-[#5ce1ff] p-[2px]">
          <div className="h-full w-full rounded-2xl bg-slate-950/70" />
        </div>
        <div className="text-sm uppercase tracking-[0.2em] text-slate-300/90">
          Usako
        </div>
      </Link>
      <nav className="flex items-center gap-3">
        <Link
          href="/"
          className="text-sm text-slate-300/90 transition hover:text-white"
        >
          Accueil
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-[#5ce1ff40] px-4 py-1.5 text-sm text-[#d9f7ff] transition hover:border-[#5ce1ff66] hover:bg-[#5ce1ff14]"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
