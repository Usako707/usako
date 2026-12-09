// Regles de facturation partagees par l'admin : offres, numerotation,
// echeances des abonnements et relances. Fichier sans acces a la base pour
// pouvoir etre teste directement (voir billing.test.ts).

export type OfferCode = "ESSENTIEL" | "SERENITE";

export const OFFERS: Record<
  OfferCode,
  { label: string; monthlyAmount: number }
> = {
  ESSENTIEL: { label: "Essentiel", monthlyAmount: 3500 },
  SERENITE: { label: "Sérénité", monthlyAmount: 7900 },
};

export function isOfferCode(value: unknown): value is OfferCode {
  return value === "ESSENTIEL" || value === "SERENITE";
}

export const TVA_MENTION = "TVA non applicable, art. 293 B du CGI";

/**
 * Mentions obligatoires sur les factures entre professionnels (clients
 * entreprises) : taux des penalites de retard et indemnite forfaitaire pour
 * frais de recouvrement (articles L441-10 et D441-5 du Code de commerce),
 * conditions d'escompte (article L441-9 du Code de commerce). Trois fois le
 * taux d'interet legal est le taux par defaut prevu par la loi quand les
 * conditions generales n'en fixent pas d'autre.
 */
export const PAYMENT_MENTIONS = [
  "En cas de retard de paiement, pénalités exigibles au taux de trois fois le taux d'intérêt légal (art. L441-10 du Code de commerce).",
  "Indemnité forfaitaire pour frais de recouvrement : 40 € (art. L441-10 et D441-5 du Code de commerce).",
  "Pas d'escompte pour paiement anticipé.",
] as const;

/** 123456 centimes : "1 234,56 €" (espaces insecables comme en francais). */
export function formatEuros(cents: number): string {
  return `${new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(cents / 100)} €`;
}

/** Variante ASCII pour les PDF (jsPDF n'affiche pas l'espace fine insecable). */
export function formatEurosPdf(cents: number): string {
  const [int, dec] = (cents / 100).toFixed(2).split(".");
  return `${int.replace(/\B(?=(\d{3})+(?!\d))/g, " ")},${dec} €`;
}

/**
 * Numero suivant d'une serie annuelle : prefixe "D" donne D-2026-001,
 * prefixe "USAKO" donne USAKO-2026-001. On part du plus grand numero deja
 * emis cette annee, pas du nombre de documents, pour ne jamais reprendre un
 * numero si un document a ete supprime.
 */
export function nextNumber(
  prefix: string,
  year: number,
  existing: string[],
): string {
  const start = `${prefix}-${year}-`;
  let max = 0;
  for (const value of existing) {
    if (!value.startsWith(start)) continue;
    const n = Number.parseInt(value.slice(start.length), 10);
    if (Number.isFinite(n) && n > max) max = n;
  }
  return `${start}${String(max + 1).padStart(3, "0")}`;
}

// Dates : l'activite est en France, toutes les comparaisons de jours et de
// mois se font a l'heure de Paris, quel que soit le fuseau du serveur.
const PARIS = "Europe/Paris";

/** "2026-12-07" pour un instant donne, vu de Paris. */
export function parisDayKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PARIS,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** "2026-12" pour un instant donne, vu de Paris. */
export function parisMonthKey(date: Date): string {
  return parisDayKey(date).slice(0, 7);
}

export function parisYear(date: Date): number {
  return Number.parseInt(parisDayKey(date).slice(0, 4), 10);
}

/** Date affichee a la francaise, 07/12/2026, vue de Paris. */
export function formatDateFr(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: PARIS }).format(date);
}

/** Nom du mois en francais, "décembre 2026", vu de Paris. */
export function formatMonthFr(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    timeZone: PARIS,
    month: "long",
    year: "numeric",
  }).format(date);
}

/**
 * Jour calendaire saisi dans un formulaire ("2026-12-15") stocke a midi UTC :
 * il reste le meme jour a Paris en heure d'hiver comme en heure d'ete.
 */
export function dayFromInput(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  if (date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  return date;
}

/**
 * Meme jour le mois suivant, en restant sur le jour d'ancrage de
 * l'abonnement : un abonnement du 31 passe au 28 ou 29 fevrier, puis revient
 * au 31 mars.
 */
export function addOneMonth(date: Date, anchorDay: number): Date {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const lastDay = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(anchorDay, lastDay), 12));
}

export type SubscriptionBadge = "PAID" | "LATE" | "UPCOMING" | "PAUSED" | "CANCELLED";

/**
 * Etat affiche pour un abonnement :
 *   en retard : echeance depassee (le paiement fait avancer l'echeance) ;
 *   paye ce mois : un paiement a ete enregistre ce mois-ci ;
 *   a venir : sinon.
 */
export function subscriptionBadge(
  sub: {
    status: "ACTIVE" | "PAUSED" | "CANCELLED";
    nextDueDate: Date;
    lastPaidAt: Date | null;
  },
  now: Date = new Date(),
): SubscriptionBadge {
  if (sub.status === "CANCELLED") return "CANCELLED";
  if (sub.status === "PAUSED") return "PAUSED";
  if (parisDayKey(sub.nextDueDate) < parisDayKey(now)) return "LATE";
  if (sub.lastPaidAt && parisMonthKey(sub.lastPaidAt) === parisMonthKey(now)) {
    return "PAID";
  }
  return "UPCOMING";
}

/** Lien mailto pre-rempli pour relancer un abonnement. Rien n'est envoye. */
export function reminderMailto(input: {
  email: string;
  name: string | null;
  offerLabel: string;
  amount: number;
  dueDate: Date;
}): string {
  const subject = `Abonnement ${input.offerLabel} : échéance du ${formatDateFr(input.dueDate)}`;
  const body = [
    `Bonjour${input.name ? ` ${input.name}` : ""},`,
    "",
    `Je me permets de revenir vers vous au sujet de votre abonnement ${input.offerLabel} (${formatEurosPdf(input.amount)} par mois), dont l'échéance du ${formatDateFr(input.dueDate)} n'a pas encore été réglée de mon côté.`,
    "",
    "Si le paiement est déjà parti, merci de ne pas tenir compte de ce message. Sinon, vous pouvez le régler par virement ou me demander un lien de paiement.",
    "",
    "Belle journée,",
    "Usako Bourdon",
    "contact@usako.fr",
  ].join("\n");
  return `mailto:${encodeURIComponent(input.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type QuoteLine = { label: string; amount: number };

/** Valide les lignes recues du formulaire. Montants en centimes, positifs. */
export function parseQuoteLines(value: unknown): QuoteLine[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 50) {
    return null;
  }
  const lines: QuoteLine[] = [];
  for (const raw of value) {
    if (typeof raw !== "object" || raw === null) return null;
    const { label, amount } = raw as { label?: unknown; amount?: unknown };
    if (typeof label !== "string" || !label.trim() || label.length > 500) {
      return null;
    }
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount <= 0) {
      return null;
    }
    lines.push({ label: label.trim(), amount });
  }
  return lines;
}

export function linesTotal(lines: QuoteLine[]): number {
  return lines.reduce((sum, line) => sum + line.amount, 0);
}
