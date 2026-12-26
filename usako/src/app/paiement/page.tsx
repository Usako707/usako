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
import Link from "next/link";
import { Receipt } from "lucide-react";
import { VioletPage } from "@/app/_components/VioletPage";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

// Rappel visible des CGV, avant de continuer et avant de confirmer le paiement.
function CgvNotice() {
  return (
    <p className="text-center text-xs leading-5 text-[#6b5f85]">
      En réglant cette prestation, vous acceptez les{" "}
      <Link
        href="/cgv"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
      >
        conditions générales de vente
      </Link>
      .
    </p>
  );
}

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
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4c2a8a] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#4c2a8a40] transition hover:bg-[#2b1659] hover:shadow-lg hover:shadow-[#4c2a8a55] disabled:opacity-50"
      >
        {loading ? "Traitement..." : "Confirmer le paiement"}
      </button>
      <CgvNotice />
      <p className="text-center text-xs text-[#6b5f85]">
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
  // Numero de devis ou de facture, facultatif : transmis a /api/checkout, qui
  // l'enregistre dans les metadonnees du paiement Stripe.
  const [documentRef, setDocumentRef] = useState("");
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
        documentRef: documentRef.trim() || undefined,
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
    <VioletPage
      eyebrow="Paiement"
      title="Règlement de prestation"
      intro="Indiquez le montant convenu et vos coordonnées de facturation. Vous recevrez votre facture par e-mail."
      withContactCta={false}
    >
      <div className="mx-auto max-w-lg space-y-8">
        {success && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
            Merci, votre paiement est bien enregistré.
          </div>
        )}

        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#eadff5] bg-[#faf7ff] text-[#4c2a8a]">
            <Receipt className="h-7 w-7" />
          </div>

          {linkError && (
            <p className="mx-auto mt-4 max-w-md rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {linkError}
            </p>
          )}

          {linkLabel && (
            <div className="mx-auto mt-4 max-w-md rounded-2xl border border-[#eadff5] bg-[#faf7ff] px-4 py-3 text-left">
              <p className="text-xs uppercase tracking-wide text-[#6b5f85]">
                Prestation
              </p>
              <p className="text-sm font-medium text-[#1e1236]">{linkLabel}</p>
              {linkClientName && (
                <p className="mt-1 text-xs text-[#6b5f85]">
                  Pour {linkClientName}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="space-y-6 rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914] sm:p-8">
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
                        ? "border-[#4c2a8a] bg-[#f3ecfb] text-[#4c2a8a]"
                        : "border-[#eadff5] text-[#4a3f63] hover:border-[#4c2a8a]/50 hover:text-[#2b1659]"
                    }`}
                  >
                    {preset} €
                  </button>
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1e1236]">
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
                    className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 pr-10 text-lg text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b5f85]">
                    €
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1e1236]">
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
                  className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 text-base text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                />
              </div>

              <p className="text-xs text-[#6b5f85]">
                Facultatif, pour recevoir une facture détaillée :
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1e1236]">
                    Nom & prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Jean Dupont"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 text-base text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#1e1236]">
                    Société
                  </label>
                  <input
                    type="text"
                    placeholder="Nom de l'entreprise"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 text-base text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#1e1236]">
                  Adresse
                </label>
                <input
                  type="text"
                  placeholder="12 rue des Lilas, 75001 Paris"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 text-base text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="document-ref"
                  className="text-sm font-medium text-[#1e1236]"
                >
                  Numéro de devis ou de facture (facultatif)
                </label>
                <input
                  id="document-ref"
                  type="text"
                  maxLength={60}
                  placeholder="Par exemple D-2026-012 ou USAKO-2026-034"
                  value={documentRef}
                  onChange={(e) => setDocumentRef(e.target.value)}
                  className="w-full rounded-2xl border border-[#d9cbea] bg-[#fdfbff] px-4 py-3 text-base text-[#1e1236] placeholder:text-[#8a7fa3] focus:border-[#4c2a8a] focus:outline-none focus:ring-2 focus:ring-[#4c2a8a33]"
                />
              </div>

              <div
                className="cf-turnstile flex justify-center"
                data-sitekey={TURNSTILE_SITE_KEY}
                data-theme="light"
              />

              {error && <p className="text-sm text-rose-600">{error}</p>}

              <CgvNotice />

              <button
                type="button"
                onClick={handleNext}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#4c2a8a] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#4c2a8a40] transition hover:bg-[#2b1659] hover:shadow-lg hover:shadow-[#4c2a8a55] disabled:opacity-50"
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
                  theme: "stripe",
                  variables: {
                    colorPrimary: "#4c2a8a",
                    colorBackground: "#ffffff",
                    colorText: "#1e1236",
                    colorTextSecondary: "#4a3f63",
                    colorDanger: "#e11d48",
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
                    className="font-semibold text-[#4c2a8a] transition hover:text-[#2b1659]"
                  >
                    &larr; Modifier le montant
                  </button>
                  <span className="text-xl font-semibold text-[#1e1236]">
                    {amount} €
                  </span>
                </div>
                <CheckoutForm onSuccess={() => setSuccess(true)} />
              </div>
            </Elements>
          )}

          {success && (
            <p className="text-center text-[#4a3f63]">
              Le paiement a été confirmé. Merci du fond du coeur !
            </p>
          )}
        </div>
      </div>
    </VioletPage>
  );
}
