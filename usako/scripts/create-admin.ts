/**
 * Script pour créer ou mettre à jour un compte admin.
 *
 * Usage: npx tsx scripts/create-admin.ts admin@usako.fr
 * Le mot de passe est demandé en saisie masquée.
 *
 * ⚠️ Ne JAMAIS passer le mot de passe en argument : il serait écrit en clair
 * dans ~/.bash_history, lisible par quiconque accède au serveur. C'est
 * exactement ce qui s'est produit lors de la compromission de juin 2026.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/** Lit une saisie au clavier sans jamais l'afficher ni l'enregistrer. */
function askHidden(question: string): Promise<string> {
  return new Promise((resolve) => {
    const stdin = process.stdin;
    process.stdout.write(question);
    stdin.setRawMode?.(true);
    stdin.resume();
    stdin.setEncoding("utf8");

    // Codes de contrôle en numérique : un caractère brut dans le source se
    // perdrait au premier copier-coller ou changement d'encodage.
    const ENTREE = [10, 13, 4]; // Entrée, retour chariot, Ctrl+D
    const INTERRUPTION = 3; // Ctrl+C
    const EFFACEMENT = [8, 127]; // Backspace, Delete

    let value = "";
    const onData = (char: string) => {
      const code = char.charCodeAt(0);

      if (ENTREE.includes(code)) {
        stdin.setRawMode?.(false);
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(value);
        return;
      }

      if (code === INTERRUPTION) {
        stdin.setRawMode?.(false);
        process.stdout.write("\n");
        process.exit(1);
      }

      if (EFFACEMENT.includes(code)) {
        value = value.slice(0, -1);
        return;
      }

      value += char;
    };

    stdin.on("data", onData);
  });
}

async function main() {
  const email = process.argv[2];

  if (!email) {
    console.error("Usage: npx tsx scripts/create-admin.ts <email>");
    process.exit(1);
  }

  if (process.argv[3]) {
    console.error(
      "\n⚠️  Ne passez pas le mot de passe en argument : il finirait en clair\n" +
        "    dans l'historique du shell. Relancez la commande sans, il vous\n" +
        "    sera demandé en saisie masquée.\n"
    );
    process.exit(1);
  }

  const password = await askHidden("Nouveau mot de passe : ");
  const confirm = await askHidden("Confirmer            : ");

  if (password.length < 12) {
    console.error("Mot de passe trop court (12 caractères minimum).");
    process.exit(1);
  }
  if (password !== confirm) {
    console.error("Les deux saisies ne correspondent pas.");
    process.exit(1);
  }

  const hash = await bcrypt.hash(password, 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: { passwordHash: hash, role: "ADMIN" },
    create: {
      email,
      passwordHash: hash,
      role: "ADMIN",
      name: "Usako",
    },
  });

  console.log(`Admin créé : ${user.email} (id: ${user.id})`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
