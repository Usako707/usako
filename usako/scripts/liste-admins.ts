/**
 * Affiche les comptes administrateurs existants (email et date de creation).
 *
 * Usage: npx tsx scripts/liste-admins.ts
 *
 * N'affiche aucun secret : ni mot de passe, ni hachage, ni jeton.
 * Sert uniquement a retrouver l'email a passer a create-admin.ts.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const admins = await prisma.user.findMany({
    where: { role: "ADMIN" },
    select: { id: true, email: true, name: true, createdAt: true },
    orderBy: { id: "asc" },
  });

  if (admins.length === 0) {
    console.log("Aucun compte ADMIN en base.");
    return;
  }

  console.log(`${admins.length} compte(s) administrateur :\n`);
  for (const a of admins) {
    const date = a.createdAt.toISOString().slice(0, 10);
    console.log(`  id ${a.id}  ${a.email}  (${a.name ?? "sans nom"}, cree le ${date})`);
  }
}

main()
  .catch((e) => {
    console.error("\nEchec :", e.message);
    console.error(
      "\nSi c'est une erreur de connexion, la base n'est peut-etre pas " +
        "joignable depuis ta machine. Dans ce cas, essaie directement " +
        "create-admin.ts avec contact@usako.fr.",
    );
  })
  .finally(() => prisma.$disconnect());
