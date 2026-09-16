"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { Receipt } from "lucide-react";
import { HomeHeader } from "@/app/_components/home/HomeHeader";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

function CheckoutForm({ onSuccess }: { onSuccess: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const result = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (result.error) {
      setError(result.error.message ?? "Une erreur est survenue.");
      setLoading(false);
    } else {
      // Record payment in database
      await fetch("/api/checkout/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentIntentId: result.paymentIntent?.id,
        }),
      });
      onSuccess();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement
        options={{
          layout: "tabs",
        }}
      />
      {error && <p className="text-sm text-rose-400">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55] disabled:opacity-50"
      >
        {loading ? "Traitement..." : "Confirmer le paiement"}
      </button>
      <p className="text-center text-xs text-slate-400/70">
        Paiement sécurisé par Stripe. Vos données bancaires ne transitent jamais
        par notre serveur.
      </p>
    </form>
  );
}

// Meme cle publique que le formulaire de contact.
const TURNSTILE_SITE_KEY = "0x4AAAAAADUdIJoXXqfuQBZD";

export default function PaiementPage() {
  const [amount, setAmount] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Lien de paiement a usage unique. Le jeton seul circule dans l'URL : le
  // libelle facture est lu en base par /api/payment-link, jamais transmis par
  // le client. On lit window.location plutot que useSearchParams pour eviter
  // d'avoir a envelopper la page dans un Suspense.
  const [linkRef, setLinkRef] = useState("");
  const [linkLabel, setLinkLabel] = useState<string | null>(null);
  const [linkClientName, setLinkClientName] = useState<string | null>(null);
  const [linkFixedAmount, setLinkFixedAmount] = useState<number | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref")?.trim();
    if (!ref) return;
    setLinkRef(ref);

    fetch("/api/payment-link?ref=" + encodeURIComponent(ref))
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setLinkError(data.error || "Ce lien n'est plus valable.");
          return;
        }
        setLinkLabel(data.description);
        setLinkClientName(data.clientName ?? null);
        if (typeof data.amount === "number") {
          setLinkFixedAmount(data.amount);
          setAmount((data.amount / 100).toString());
        }
      })
      .catch(() => setLinkError("Impossible de verifier ce lien."));
  }, []);

  const presets = [5, 10, 25, 50];

  async function handleNext() {
    const value = parseFloat(amount);
    if (!value || value < 1) {
      setError("Le montant minimum est de 1 €.");
      return;
    }
    if (!email) {
      setError("L'adresse email est requise pour le reçu.");
      return;
    }

    // Turnstile injecte un champ cache dans le DOM. Comme on envoie du JSON et
    // non un FormData, il faut aller le chercher explicitement, contrairement
    // au formulaire de contact qui poste en natif.
    const turnstileToken = (
      document.querySelector('[name="cf-turnstile-response"]') as HTMLInputElement | null
    )?.value;

    if (!turnstileToken) {
      setError("Verification anti-bot en cours, reessayez dans un instant.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: value,
        email,
        fullName,
        company,
        address,
        ref: linkRef || undefined,
        turnstileToken,
      }),
    });

    const data = await res.json();

    if (data.clientSecret) {
      setClientSecret(data.clientSecret);
    } else {
      setError(data.error || "Une erreur est survenue.");
    }
    setLoading(false);
  }

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-6%] top-10 h-56 w-56 bg-[#5ce1ff33]" />
      </div>

      <HomeHeader />

      <main className="mx-auto mt-14 max-w-lg space-y-10">
        {success && (
          <div className="rounded-2xl border border-[#5ce1ff55] bg-[#5ce1ff12] px-5 py-4 text-sm text-[#d9f7ff]">
            Merci, votre paiement est bien enregistré.
          </div>
        )}

        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#5ce1ff40] bg-[#5ce1ff14] text-[#5ce1ff]">
            <Receipt className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-semibold text-white">
            Règlement de prestation
          </h1>
          <p className="text-slate-300/80">
            Indiquez le montant convenu et vos coordonnées de facturation. Vous
            recevrez votre facture par e-mail.
          </p>

          {linkError && (
            <p className="mx-auto mt-4 max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {linkError}
            </p>
          )}

          {linkLabel && (
            <div className="mx-auto mt-4 max-w-md rounded-2xl border border-[#5ce1ff33] bg-[#5ce1ff0d] px-4 py-3 text-left">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Prestation
              </p>
              <p className="text-sm font-medium text-white">{linkLabel}</p>
              {linkClientName && (
                <p className="mt-1 text-xs text-slate-400">
                  Pour {linkClientName}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="glass-card space-y-6 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30 sm:p-8">
          {!clientSecret && !success && (
            <>
              {linkFixedAmount === null && (
                <div className="flex flex-wrap justify-center gap-3">
                  {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setAmount(String(preset));
                      setError(null);
                    }}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                      amount === String(preset)
                        ? "border-[#5ce1ff] bg-[#5ce1ff14] text-[#5ce1ff]"
                        : "border-white/10 text-slate-300 hover:border-[#5ce1ff55] hover:text-white"
                    }`}
                  >
                    {preset} €
                  </button>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm text-slate-300">
                  {linkFixedAmount === null
                    ? "Ou saisissez un montant libre"
                    : "Montant a regler"}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    placeholder="0.00"
                    readOnly={linkFixedAmount !== null}
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setError(null);
                    }}
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 pr-10 text-lg text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                    €
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300">
                  Votre email * (pour le reçu)
                </label>
                <input
                  type="email"
                  placeholder="nom@exemple.fr"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
                />
              </div>

              <p className="text-xs text-slate-400/70">
                Facultatif, pour recevoir une facture détaillée :
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm text-slate-300">
                    Nom & prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Jean Dupont"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-300">
                    Société
                  </label>
                  <input
                    type="text"
                    placeholder="Nom de l'entreprise"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-slate-300">
                  Adresse
                </label>
                <input
                  type="text"
                  placeholder="12 rue des Lilas, 75001 Paris"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-[#5ce1ff66] focus:outline-none focus:ring-2 focus:ring-[#5ce1ff33]"
                />
              </div>

              <div
                className="cf-turnstile flex justify-center"
                data-sitekey={TURNSTILE_SITE_KEY}
                data-theme="dark"
              />

              {error && <p className="text-sm text-rose-400">{error}</p>}

              <button
                type="button"
                onClick={handleNext}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5ce1ff] px-5 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-[#5ce1ff40] transition hover:bg-[#7fe7ff] hover:shadow-lg hover:shadow-[#5ce1ff55] disabled:opacity-50"
              >
                {loading ? "Chargement..." : "Continuer"}
              </button>
            </>
          )}

          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />

          {clientSecret && !success && (
            <Elements
              stripe={stripePromise}
              options={{
                clientSecret,
                appearance: {
                  theme: "night",
                  variables: {
                    colorPrimary: "#5ce1ff",
                    colorBackground: "#0b1424",
                    colorText: "#e2e8f0",
                    colorTextSecondary: "#94a3b8",
                    borderRadius: "16px",
                    fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                  },
                },
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <button
                    type="button"
                    onClick={() => setClientSecret(null)}
                    className="text-[#5ce1ff] transition hover:text-[#7fe7ff]"
                  >
                    &larr; Modifier le montant
                  </button>
                  <span className="text-xl font-semibold text-white">
                    {amount} €
                  </span>
                </div>
                <CheckoutForm onSuccess={() => setSuccess(true)} />
              </div>
            </Elements>
          )}

          {success && (
            <p className="text-center text-slate-300/80">
              Le paiement a été confirmé. Merci du fond du coeur !
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
