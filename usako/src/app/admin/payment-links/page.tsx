import { redirect } from "next/navigation";
import Link from "next/link";
import { headers } from "next/headers";
import { prisma } from "../../../lib/prisma";
import { isAuthenticated } from "../../../lib/auth";
import { PaymentLinkForm } from "../_components/PaymentLinkForm";

export const dynamic = "force-dynamic";

const formatAmount = (cents: number | null) =>
  cents === null ? "Prix libre" : `${(cents / 100).toFixed(2)} €`;

const formatDate = (date: Date | null) =>
  date ? date.toLocaleDateString("fr-FR") : "-";

export default async function PaymentLinksPage() {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  const headerList = await headers();
  const host = headerList.get("host") ?? "usako.fr";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const baseUrl = `${protocol}://${host}`;

  const links = await prisma.paymentLink.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const now = Date.now();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            Liens de paiement
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Un lien, une prestation, un seul paiement. Le libellé est lu en base
            et jamais transmis par l&apos;URL.
          </p>
        </div>
        <Link
          href="/admin"
          className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-[#5ce1ff55] hover:text-white"
        >
          Retour
        </Link>
      </div>

      <div className="glass-card rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/30">
        <PaymentLinkForm baseUrl={baseUrl} />
      </div>

      <div className="glass-card overflow-hidden rounded-3xl border border-white/10 shadow-xl shadow-black/30">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3">Prestation</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Montant</th>
              <th className="px-4 py-3">État</th>
              <th className="px-4 py-3">Créé le</th>
            </tr>
          </thead>
          <tbody>
            {links.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-slate-400">
                  Aucun lien pour le moment.
                </td>
              </tr>
            )}
            {links.map((link) => {
              const expired =
                !link.usedAt &&
                link.expiresAt !== null &&
                link.expiresAt.getTime() < now;

              return (
                <tr key={link.id} className="border-b border-white/5">
                  <td className="px-4 py-3 text-white">{link.description}</td>
                  <td className="px-4 py-3 text-slate-300">
                    {link.clientName ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {formatAmount(link.amount)}
                  </td>
                  <td className="px-4 py-3">
                    {link.usedAt ? (
                      <span className="text-emerald-300">
                        Payé le {formatDate(link.usedAt)}
                      </span>
                    ) : expired ? (
                      <span className="text-slate-500">Expiré</span>
                    ) : (
                      <span className="text-[#5ce1ff]">
                        Actif jusqu&apos;au {formatDate(link.expiresAt)}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-400">
                    {formatDate(link.createdAt)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
