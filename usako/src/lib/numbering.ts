import { prisma } from "./prisma";
import { nextNumber, parisYear } from "./billing";

/** Numero de facture suivant, serie existante USAKO-AAAA-NNN. */
export async function nextInvoiceNumber(now: Date = new Date()): Promise<string> {
  const year = parisYear(now);
  const rows = await prisma.invoice.findMany({
    where: { number: { startsWith: `USAKO-${year}-` } },
    select: { number: true },
  });
  return nextNumber("USAKO", year, rows.map((r) => r.number));
}

/** Numero de devis suivant, serie D-AAAA-NNN. */
export async function nextQuoteNumber(now: Date = new Date()): Promise<string> {
  const year = parisYear(now);
  const rows = await prisma.quote.findMany({
    where: { number: { startsWith: `D-${year}-` } },
    select: { number: true },
  });
  return nextNumber("D", year, rows.map((r) => r.number));
}
