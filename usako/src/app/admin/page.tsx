import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import { isAuthenticated } from "../../lib/auth";
import {
  CreateInvoiceButton,
  DownloadInvoiceButton,
} from "./_components/PaymentActions";
import { ProjectStatusSelect } from "./_components/ProjectStatusSelect";
import { AdminTabs } from "./_components/AdminTabs";
import { LogoutButton } from "./_components/LogoutButton";
import { ChangePasswordButton } from "./_components/ChangePasswordButton";
import { SubscriptionActions } from "./_components/SubscriptionActions";
import {
  QuoteActions,
  QuoteStatusSelect,
} from "./_components/QuoteActions";
import {
  OFFERS,
  TVA_MENTION,
  formatDateFr,
  formatEuros,
  parisMonthKey,
  reminderMailto,
  subscriptionBadge,
  type SubscriptionBadge,
} from "../../lib/billing";

const badgeStyles: Record<SubscriptionBadge, { label: string; cls: string }> = {
  PAID: { label: "Payé ce mois", cls: "bg-emerald-500/20 text-emerald-300" },
  LATE: { label: "En retard", cls: "bg-rose-500/20 text-rose-300" },
  UPCOMING: { label: "À venir", cls: "bg-blue-500/20 text-blue-300" },
  PAUSED: { label: "Suspendu", cls: "bg-white/10 text-slate-300" },
  CANCELLED: { label: "Résilié", cls: "bg-white/10 text-slate-400" },
};

const invoiceStatus: Record<string, { label: string; cls: string }> = {
  PAID: { label: "Payée", cls: "bg-emerald-500/20 text-emerald-300" },
  SENT: { label: "Non payée", cls: "bg-rose-500/20 text-rose-300" },
  DRAFT: { label: "Brouillon", cls: "bg-white/10 text-slate-300" },
  CANCELLED: { label: "Annulée", cls: "bg-white/10 text-slate-400" },
};

const sectionHint = "mt-1 text-sm text-slate-300/70";
const thClass = "px-4 py-3";
const headRow =
  "border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70";
const bodyRow =
  "border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]";
const linkClass =
  "text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]";

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const now = new Date();
  // Un peu plus d'un mois en arriere suffit pour "encaisse ce mois" ; le
  // filtre exact se fait ensuite au mois de Paris.
  const monthWindow = new Date(now.getTime() - 35 * 24 * 60 * 60 * 1000);

  const [
    clients,
    recentPayments,
    invoices,
    projects,
    works,
    subscriptions,
    quotes,
    monthPayments,
  ] = await Promise.all([
    prisma.client.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { projects: true, invoices: true, payments: true } },
      },
    }),
    prisma.payment.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: { client: true },
    }),
    prisma.invoice.findMany({
      orderBy: { createdAt: "desc" },
      include: { client: true },
    }),
    prisma.project.findMany({
      orderBy: { createdAt: "desc" },
      include: { client: true },
    }),
    prisma.work.findMany({
      orderBy: { position: "asc" },
    }),
    prisma.subscription.findMany({
      where: { status: { not: "CANCELLED" } },
      orderBy: { nextDueDate: "asc" },
      include: { client: true },
    }),
    prisma.quote.findMany({
      orderBy: { createdAt: "desc" },
      include: { client: true, invoice: { select: { number: true } } },
    }),
    prisma.payment.findMany({
      where: { createdAt: { gte: monthWindow } },
      select: { amount: true, createdAt: true },
    }),
  ]);

  const currentMonth = parisMonthKey(now);
  const cashedThisMonth = monthPayments
    .filter((p) => parisMonthKey(p.createdAt) === currentMonth)
    .reduce((sum, p) => sum + p.amount, 0);

  const subsWithBadge = subscriptions.map((s) => ({
    ...s,
    badge: subscriptionBadge(s, now),
  }));
  const activeSubs = subsWithBadge.filter((s) => s.status === "ACTIVE");
  const lateSubs = activeSubs.filter((s) => s.badge === "LATE");
  const lateAmount = lateSubs.reduce((sum, s) => sum + s.monthlyAmount, 0);
  const essentielCount = activeSubs.filter((s) => s.offer === "ESSENTIEL").length;
  const sereniteCount = activeSubs.filter((s) => s.offer === "SERENITE").length;
  const pendingQuotes = quotes.filter((q) => q.status === "SENT");
  const pendingAmount = pendingQuotes.reduce((sum, q) => sum + q.amount, 0);

  const primaryButton =
    "rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]";

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-6xl space-y-10">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="shrink-0">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              administration
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white">
              Tableau de bord
            </h1>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/admin/clients/new"
              className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]"
            >
              + Client
            </Link>
            <Link
              href="/admin/projects/new"
              className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]"
            >
              + Projet
            </Link>
            <Link
              href="/admin/works/new"
              className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]"
            >
              + Réalisation
            </Link>
            <Link href="/admin/quotes/new" className={primaryButton}>
              + Devis
            </Link>
            <Link href="/admin/subscriptions/new" className={primaryButton}>
              + Abonnement
            </Link>
            <Link
              href="/admin/invoices/new"
              className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]"
            >
              + Facture
            </Link>
            <Link
              href="/admin/payment-links"
              className="rounded-full border border-[#5ce1ff66] px-4 py-2 text-sm text-[#5ce1ff] transition hover:bg-[#5ce1ff14]"
            >
              Liens de paiement
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20"
            >
              Retour au site
            </Link>
            <ChangePasswordButton />
            <LogoutButton />
          </div>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Encaissé ce mois</p>
            <p className="mt-1 whitespace-nowrap text-xl font-semibold sm:text-3xl text-white">
              {formatEuros(cashedThisMonth)}
            </p>
            <p className="mt-2 text-xs capitalize text-slate-400">
              {new Intl.DateTimeFormat("fr-FR", {
                timeZone: "Europe/Paris",
                month: "long",
                year: "numeric",
              }).format(now)}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Abonnements actifs</p>
            <p className="mt-1 whitespace-nowrap text-xl font-semibold sm:text-3xl text-white">
              {activeSubs.length}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {essentielCount} Essentiel, {sereniteCount} Sérénité
            </p>
          </div>
          <div
            className={`rounded-2xl border p-5 ${
              lateSubs.length > 0
                ? "border-rose-500/20 bg-rose-500/[0.06]"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            <p className="text-sm text-slate-300/70">Paiements en retard</p>
            <p
              className={`mt-1 whitespace-nowrap text-xl font-semibold sm:text-3xl ${
                lateSubs.length > 0 ? "text-rose-300" : "text-white"
              }`}
            >
              {lateSubs.length}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {lateSubs.length > 0
                ? `${formatEuros(lateAmount)} à relancer`
                : "Tout est à jour"}
            </p>
          </div>
          <div
            className={`rounded-2xl border p-5 ${
              pendingQuotes.length > 0
                ? "border-amber-500/20 bg-amber-500/[0.06]"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            <p className="text-sm text-slate-300/70">Devis en attente</p>
            <p
              className={`mt-1 whitespace-nowrap text-xl font-semibold sm:text-3xl ${
                pendingQuotes.length > 0 ? "text-amber-200" : "text-white"
              }`}
            >
              {pendingQuotes.length}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {pendingQuotes.length > 0
                ? `${formatEuros(pendingAmount)} envoyés, sans réponse`
                : "Aucun devis envoyé en attente"}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <AdminTabs
          tabs={[
            { id: "overview", label: "Vue d'ensemble" },
            { id: "clients", label: "Clients", count: clients.length },
            { id: "projects", label: "Projets", count: projects.length },
            { id: "works", label: "Réalisations", count: works.length },
            { id: "payments", label: "Paiements", count: recentPayments.length },
          ]}
        >
          {{
            overview: (
              <div className="space-y-10">
                {/* Abonnements */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-white">Abonnements</h2>
                      <p className={sectionHint}>
                        Suivi mensuel des offres Essentiel et Sérénité.
                      </p>
                    </div>
                    <Link href="/admin/subscriptions/new" className={primaryButton}>
                      + Abonnement
                    </Link>
                  </div>
                  {subsWithBadge.length === 0 ? (
                    <p className="text-sm text-slate-300/70">
                      Aucun abonnement pour le moment.
                    </p>
                  ) : (
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                      <table className="w-full min-w-[760px] text-sm">
                        <thead>
                          <tr className={headRow}>
                            <th className={thClass}>Client</th>
                            <th className={thClass}>Offre</th>
                            <th className={thClass}>Statut</th>
                            <th className={thClass}>Prochaine échéance</th>
                            <th className={`${thClass} text-right`}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {subsWithBadge.map((sub) => (
                            <tr key={sub.id} className={bodyRow}>
                              <td className="px-4 py-3">
                                <Link
                                  href={`/admin/clients/${sub.clientId}`}
                                  className={`font-medium ${linkClass}`}
                                >
                                  {sub.client.name || sub.client.email}
                                </Link>
                                {sub.client.company && (
                                  <div className="text-xs text-slate-400">
                                    {sub.client.company}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <span className="rounded-full bg-[#5ce1ff14] px-2 py-0.5 text-xs text-[#5ce1ff]">
                                  {OFFERS[sub.offer].label}
                                </span>
                                <span className="ml-2 text-slate-300">
                                  {formatEuros(sub.monthlyAmount)}/mois
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`rounded-full px-2 py-1 text-xs ${badgeStyles[sub.badge].cls}`}
                                >
                                  {badgeStyles[sub.badge].label}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                {formatDateFr(sub.nextDueDate)}
                              </td>
                              <td className="px-4 py-3">
                                <SubscriptionActions
                                  subscriptionId={sub.id}
                                  status={sub.status}
                                  late={sub.badge === "LATE"}
                                  dueLabel={formatDateFr(sub.nextDueDate)}
                                  amountLabel={formatEuros(sub.monthlyAmount)}
                                  reminderHref={reminderMailto({
                                    email: sub.client.email,
                                    name: sub.client.name,
                                    offerLabel: OFFERS[sub.offer].label,
                                    amount: sub.monthlyAmount,
                                    dueDate: sub.nextDueDate,
                                  })}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                {/* Devis */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-white">Devis</h2>
                      <p className={sectionHint}>{TVA_MENTION}</p>
                    </div>
                    <Link href="/admin/quotes/new" className={primaryButton}>
                      + Devis
                    </Link>
                  </div>
                  {quotes.length === 0 ? (
                    <p className="text-sm text-slate-300/70">Aucun devis.</p>
                  ) : (
                    <div className="overflow-x-auto rounded-2xl border border-white/10">
                      <table className="w-full min-w-[860px] text-sm">
                        <thead>
                          <tr className={headRow}>
                            <th className={thClass}>N°</th>
                            <th className={thClass}>Date</th>
                            <th className={thClass}>Client</th>
                            <th className={thClass}>Description</th>
                            <th className={`${thClass} text-right`}>Montant</th>
                            <th className={thClass}>Statut</th>
                            <th className={`${thClass} text-right`}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {quotes.map((quote) => (
                            <tr key={quote.id} className={bodyRow}>
                              <td className="px-4 py-3 font-medium text-white">
                                {quote.number}
                              </td>
                              <td className="px-4 py-3">
                                {formatDateFr(quote.issuedAt)}
                              </td>
                              <td className="px-4 py-3">
                                <Link
                                  href={`/admin/clients/${quote.clientId}`}
                                  className={linkClass}
                                >
                                  {quote.client.name || quote.client.email}
                                </Link>
                              </td>
                              <td className="px-4 py-3 text-slate-300/70">
                                {quote.description || "-"}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-white">
                                {formatEuros(quote.amount)}
                              </td>
                              <td className="px-4 py-3">
                                <QuoteStatusSelect
                                  quoteId={quote.id}
                                  status={quote.status}
                                  invoiced={quote.invoiceId !== null}
                                />
                              </td>
                              <td className="px-4 py-3">
                                <QuoteActions
                                  quoteId={quote.id}
                                  status={quote.status}
                                  invoiceNumber={quote.invoice?.number ?? null}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>

                {/* Factures */}
                <section className="space-y-3">
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold text-white">Factures</h2>
                      <p className={sectionHint}>{TVA_MENTION}</p>
                    </div>
                  </div>
                {invoices.length === 0 ? (
                  <p className="text-sm text-slate-300/70">Aucune facture.</p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[760px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                          <th className="px-4 py-3">N°</th>
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Description</th>
                          <th className="px-4 py-3">Statut</th>
                          <th className="px-4 py-3 text-right">Montant</th>
                          <th className="px-4 py-3 text-right">PDF</th>
                        </tr>
                      </thead>
                      <tbody>
                        {invoices.map((invoice) => (
                          <tr
                            key={invoice.id}
                            className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3 font-medium text-white">
                              {invoice.number}
                            </td>
                            <td className="px-4 py-3">
                              {new Date(
                                invoice.createdAt,
                              ).toLocaleDateString("fr-FR")}
                            </td>
                            <td className="px-4 py-3">
                              <Link
                                href={`/admin/clients/${invoice.clientId}`}
                                className="text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                              >
                                {invoice.client.name || invoice.client.email}
                              </Link>
                            </td>
                            <td className="px-4 py-3 text-slate-300/70">
                              {invoice.description}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`rounded-full px-2 py-1 text-xs ${invoiceStatus[invoice.status]?.cls}`}
                              >
                                {invoiceStatus[invoice.status]?.label}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-white">
                              {(invoice.amount / 100).toFixed(2)} €
                            </td>
                            <td className="px-4 py-3 text-right">
                              <DownloadInvoiceButton invoiceId={invoice.id} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                </section>
              </div>
            ),

            clients: (
              <section>
                {clients.length === 0 ? (
                  <p className="text-sm text-slate-300/70">
                    Aucun client pour le moment.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[640px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                          <th className="px-4 py-3">Nom</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Société</th>
                          <th className="px-4 py-3">Offre</th>
                          <th className="px-4 py-3">Projets</th>
                          <th className="px-4 py-3">Factures</th>
                          <th className="px-4 py-3">Paiements</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.map((client) => (
                          <tr
                            key={client.id}
                            className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3 font-medium">
                              <Link
                                href={`/admin/clients/${client.id}`}
                                className="text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                              >
                                {client.name || client.email}
                              </Link>
                            </td>
                            <td className="px-4 py-3">{client.email}</td>
                            <td className="px-4 py-3">
                              {client.company || "-"}
                            </td>
                            <td className="px-4 py-3">
                              {client.offer ? (
                                <span className="rounded-full bg-[#5ce1ff14] px-2 py-0.5 text-xs text-[#5ce1ff]">
                                  {OFFERS[client.offer].label}
                                </span>
                              ) : (
                                "-"
                              )}
                            </td>
                            <td className="px-4 py-3">
                              {client._count.projects}
                            </td>
                            <td className="px-4 py-3">
                              {client._count.invoices}
                            </td>
                            <td className="px-4 py-3">
                              {client._count.payments}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ),

            projects: (
              <section>
                {projects.length === 0 ? (
                  <p className="text-sm text-slate-300/70">Aucun projet.</p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[640px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                          <th className="px-4 py-3">Titre</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Description</th>
                          <th className="px-4 py-3">Statut</th>
                          <th className="px-4 py-3">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projects.map((project) => (
                          <tr
                            key={project.id}
                            className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3 font-medium">
                              <Link
                                href={`/admin/projects/${project.id}`}
                                className="text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                              >
                                {project.title}
                              </Link>
                            </td>
                            <td className="px-4 py-3">
                              {project.client?.name ||
                                project.client?.email ||
                                "-"}
                            </td>
                            <td className="px-4 py-3 text-slate-300/70">
                              {project.summary || "-"}
                            </td>
                            <td className="px-4 py-3">
                              <ProjectStatusSelect
                                projectId={project.id}
                                currentStatus={project.status}
                              />
                            </td>
                            <td className="px-4 py-3">
                              {new Date(
                                project.createdAt,
                              ).toLocaleDateString("fr-FR")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ),

            works: (
              <section>
                {works.length === 0 ? (
                  <p className="text-sm text-slate-300/70">
                    Aucune réalisation.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[640px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                          <th className="px-4 py-3">Label</th>
                          <th className="px-4 py-3">Titre</th>
                          <th className="px-4 py-3">Tags</th>
                          <th className="px-4 py-3">Visible</th>
                          <th className="px-4 py-3">Lien</th>
                        </tr>
                      </thead>
                      <tbody>
                        {works.map((work) => (
                          <tr
                            key={work.id}
                            className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3 font-medium">
                              <Link
                                href={`/admin/works/${work.id}`}
                                className="text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                              >
                                {work.brand}
                              </Link>
                            </td>
                            <td className="px-4 py-3">{work.title}</td>
                            <td className="px-4 py-3">
                              <div className="flex flex-wrap gap-1">
                                {work.tags
                                  .split(",")
                                  .map((t) => t.trim())
                                  .filter(Boolean)
                                  .map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-full bg-[#5ce1ff14] px-2 py-0.5 text-xs text-[#5ce1ff]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`rounded-full px-2 py-1 text-xs ${
                                  work.visible
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : "bg-white/10 text-slate-400"
                                }`}
                              >
                                {work.visible ? "Oui" : "Non"}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-slate-300/70">
                              {work.link ? (
                                <a
                                  href={work.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#5ce1ff] hover:text-[#7fe7ff]"
                                >
                                  ↗
                                </a>
                              ) : (
                                "-"
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ),

            payments: (
              <section>
                {recentPayments.length === 0 ? (
                  <p className="text-sm text-slate-300/70">Aucun paiement.</p>
                ) : (
                  <div className="overflow-x-auto rounded-2xl border border-white/10">
                    <table className="w-full min-w-[640px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Email</th>
                          <th className="px-4 py-3">Client</th>
                          <th className="px-4 py-3">Motif</th>
                          <th className="px-4 py-3 text-right">Montant</th>
                          <th className="px-4 py-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentPayments.map((payment) => (
                          <tr
                            key={payment.id}
                            className="border-b border-white/5 text-slate-200 transition hover:bg-white/[0.02]"
                          >
                            <td className="px-4 py-3">
                              {new Date(
                                payment.createdAt,
                              ).toLocaleDateString("fr-FR")}
                            </td>
                            <td className="px-4 py-3">{payment.email}</td>
                            <td className="px-4 py-3">
                              {payment.clientId ? (
                                <Link
                                  href={`/admin/clients/${payment.clientId}`}
                                  className="text-white underline underline-offset-2 decoration-white/20 transition hover:decoration-[#5ce1ff] hover:text-[#5ce1ff]"
                                >
                                  {payment.client?.name || payment.email}
                                </Link>
                              ) : (
                                "-"
                              )}
                            </td>
                            <td className="px-4 py-3 text-slate-300/70">
                              {payment.description}
                              {payment.method === "VIREMENT" && (
                                <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-300">
                                  Virement
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-white">
                              {(payment.amount / 100).toFixed(2)} €
                            </td>
                            <td className="px-4 py-3 text-right">
                              {payment.method === "STRIPE" ? (
                                <CreateInvoiceButton paymentId={payment.id} />
                              ) : (
                                <span className="text-xs text-slate-500">Facturé</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ),

          }}
        </AdminTabs>
      </main>
    </div>
  );
}
