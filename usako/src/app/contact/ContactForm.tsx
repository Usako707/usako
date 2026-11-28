"use client";

import { ArrowRight } from "lucide-react";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

const TURNSTILE_SITE_KEY = "0x4AAAAAADUdIJoXXqfuQBZD";

type TurnstileApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string;
      theme?: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function ContactForm() {
  const [token, setToken] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const [renderedAt] = useState(() => Date.now());
  const widgetRef = useRef<HTMLDivElement>(null);
  const rendered = useRef(false);

  useEffect(() => {
    if (!scriptReady || rendered.current || !widgetRef.current || !window.turnstile) {
      return;
    }
    rendered.current = true;
    window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "dark",
      callback: (value) => setToken(value),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }, [scriptReady]);

  return (
    <>
      <form
        className="mt-6 grid gap-5"
        action="/api/contact"
        method="post"
        onSubmit={(event) => {
          if (!token) {
            event.preventDefault();
          }
        }}
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
        />
        <input type="hidden" name="renderedAt" value={renderedAt} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-200">
            Nom
            <input
              name="name"
              placeholder="Votre nom"
              required
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-200">
            Email
            <input
              name="email"
              type="email"
              placeholder="nom@entreprise.fr"
              required
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-200">
            Société
            <input
              name="company"
              placeholder="Nom de marque"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-200">
            Budget
            <select
              name="budget"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
              defaultValue=""
            >
              <option value="" disabled>
                Choisir une fourchette
              </option>
              <option value="moins-2k">Moins de 2k</option>
              <option value="2-5k">2k - 5k</option>
              <option value="5-10k">5k - 10k</option>
              <option value="10k+">10k+</option>
              <option value="a-definir">À définir</option>
            </select>
          </label>
        </div>

        <label className="space-y-2 text-sm text-slate-200">
          Délais
          <input
            name="timeline"
            placeholder="Date souhaitée, jalons, contraintes"
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
          />
        </label>

        <label className="space-y-2 text-sm text-slate-200">
          Message
          <textarea
            name="message"
            rows={5}
            placeholder="Décrivez votre besoin, vos inspirations, vos objectifs."
            required
            className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
          />
        </label>

        <div ref={widgetRef} className="flex justify-center" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400/80">
            Vos informations restent privées et ne sont pas partagées.
          </p>
          <button
            type="submit"
            disabled={!token}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55] disabled:opacity-50"
          >
            Envoyer la demande
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </form>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
      />
    </>
  );
}
