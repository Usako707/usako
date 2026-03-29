"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookies-consent")) {
      setVisible(true);
    }
  }, []);

  function handleConsent(accepted: boolean) {
    localStorage.setItem("cookies-consent", accepted ? "accepted" : "refused");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#070b14]/95 px-4 py-4 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-300/85">
          Ce site utilise des cookies pour améliorer votre expérience.{" "}
          <Link
            href="/confidentialite"
            className="text-[#5ce1ff] underline underline-offset-2 transition hover:text-[#7fe7ff]"
          >
            En savoir plus
          </Link>
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleConsent(false)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20 hover:text-white"
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => handleConsent(true)}
            className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff]"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
