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

export default async function AdminPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const [clients, recentPayments, invoices, projects, works] = await Promise.all([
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
  ]);

  const totalRevenue = recentPayments.reduce((sum, p) => sum + p.amount, 0);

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
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Clients</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {clients.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Projets</p>
            <p className="mt-1 text-3xl font-semibold text-white">
              {projects.length}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <p className="text-sm text-slate-300/70">Paiements</p>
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

        {/* Tabs */}
        <AdminTabs
          tabs={[
            { id: "clients", label: "Clients", count: clients.length },
            { id: "projects", label: "Projets", count: projects.length },
            { id: "works", label: "Réalisations", count: works.length },
            { id: "payments", label: "Paiements", count: recentPayments.length },
            { id: "invoices", label: "Factures", count: invoices.length },
          ]}
        >
          {{
            clients: (
              <section>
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
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <table className="w-full text-sm">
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
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <table className="w-full text-sm">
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
                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    <table className="w-full text-sm">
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
            ),

            invoices: (
              <section>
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
            ),
          }}
        </AdminTabs>
      </main>
    </div>
  );
}
