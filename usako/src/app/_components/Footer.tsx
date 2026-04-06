import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm text-slate-300/60">
          &copy; {new Date().getFullYear()} Usako. Tous droits réservés.
        </p>
        <nav className="flex flex-col items-center gap-3 text-sm text-slate-300/60 sm:flex-row sm:gap-6">
          <Link
            href="/mentions-legales"
            className="transition hover:text-[#5ce1ff]"
          >
            Mentions légales
          </Link>
          <Link
            href="/confidentialite"
            className="transition hover:text-[#5ce1ff]"
          >
            Confidentialité
          </Link>
          <Link href="/a-propos" className="transition hover:text-[#5ce1ff]">
            À propos
          </Link>
          <Link href="/contact" className="transition hover:text-[#5ce1ff]">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
