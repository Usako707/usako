import Link from "next/link";
import { HomeHeader } from "@/app/_components/home/HomeHeader";

export default function NotFound() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <HomeHeader />

      <main className="mx-auto mt-24 max-w-lg text-center space-y-6">
        <p className="text-8xl font-bold text-[#5ce1ff]">404</p>
        <h1 className="text-2xl font-semibold text-white">
          Page introuvable
        </h1>
        <p className="text-slate-300/80">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
        >
          Retour à l'accueil
        </Link>
      </main>
    </div>
  );
}
