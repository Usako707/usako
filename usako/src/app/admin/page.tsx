import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { prisma } from "../../lib/prisma";
import {
  CreateInvoiceButton,
  DownloadInvoiceButton,
} from "./_components/PaymentActions";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin-token")?.value === process.env.ADMIN_SECRET;
}

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const [clients, recentPayments, invoices] = await Promise.all([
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
  ]);

  const totalRevenue = recentPayments.reduce((sum, p) => sum + p.amount, 0);

  // Build a set of paymentIds that already have an invoice
  const invoicedPaymentStripeIds = new Set(
    invoices.map((inv) => inv.description),
  );

  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10">
      <main className="mx-auto max-w-6xl space-y-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              administration
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-white">
              Tableau de bord
            </h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/clients/new"
              className="rounded-full bg-[#5ce1ff] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#7fe7ff]"
            >
              + Nouveau client
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/20"
            >
              Retour au site
            </Link>
          </div>
        </header>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Clients</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {clients.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Paiements récents</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {(totalRevenue / 100).toFixed(2)} €
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Factures</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {invoices.length}
            </p>
          </div>
        </div>

        {/* Client list */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Clients</h2>
          {clients.length === 0 ? (
            <p className="text-sm text-slate-300/70">
              Aucun client pour le moment.
            </p>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                    <th className="px-4 py-3">Nom</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Société</th>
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
                      <td className="px-4 py-3 font-medium text-white">
                        {client.name || "—"}
                      </td>
                      <td className="px-4 py-3">{client.email}</td>
                      <td className="px-4 py-3">{client.company || "—"}</td>
                      <td className="px-4 py-3">{client._count.projects}</td>
                      <td className="px-4 py-3">{client._count.invoices}</td>
                      <td className="px-4 py-3">{client._count.payments}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Recent payments */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">
            Derniers paiements
          </h2>
          {recentPayments.length === 0 ? (
            <p className="text-sm text-slate-300/70">Aucun paiement.</p>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04] text-left text-xs uppercase tracking-wider text-slate-300/70">
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Client</th>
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
                        {new Date(payment.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-3">{payment.email}</td>
                      <td className="px-4 py-3">
                        {payment.client?.name || "—"}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-white">
                        {(payment.amount / 100).toFixed(2)} €
                      </td>
                      <td className="px-4 py-3 text-right">
                        <CreateInvoiceButton paymentId={payment.id} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Invoices */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Factures</h2>
          {invoices.length === 0 ? (
            <p className="text-sm text-slate-300/70">Aucune facture.</p>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-sm">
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
                        {new Date(invoice.createdAt).toLocaleDateString("fr-FR")}
                      </td>
                      <td className="px-4 py-3">
                        {invoice.client.name || invoice.client.email}
                      </td>
                      <td className="px-4 py-3 text-slate-300/70">
                        {invoice.description}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${
                            invoice.status === "PAID"
                              ? "bg-emerald-500/20 text-emerald-300"
                              : invoice.status === "SENT"
                                ? "bg-amber-500/20 text-amber-300"
                                : "bg-white/10 text-slate-300"
                          }`}
                        >
                          {invoice.status === "PAID"
                            ? "Payée"
                            : invoice.status === "SENT"
                              ? "Envoyée"
                              : invoice.status === "DRAFT"
                                ? "Brouillon"
                                : "Annulée"}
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
      </main>
    </div>
  );
}
