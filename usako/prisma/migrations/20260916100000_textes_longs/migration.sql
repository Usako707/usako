-- Passage des champs de texte libre de VARCHAR(191) a TEXT.
--
-- MySQL etait en mode permissif : au lieu de refuser un texte trop long, il le
-- coupait silencieusement a 191 caracteres. Deux descriptions de realisations
-- ont ete tronquees en plein mot avant qu'on s'en apercoive. Le meme risque
-- existait sur les descriptions de factures, qui sont des documents comptables.
--
-- Aucune donnee n'est perdue : TEXT est strictement plus large que VARCHAR(191).
-- Ce qui a deja ete tronque est perdu et devra etre ressaisi.

ALTER TABLE `Work` MODIFY `description` TEXT NOT NULL;

ALTER TABLE `Invoice` MODIFY `description` TEXT NULL;

ALTER TABLE `Project` MODIFY `summary` TEXT NULL;

ALTER TABLE `PaymentLink` MODIFY `description` TEXT NOT NULL;

-- Payment.description reste en VARCHAR(191) : MySQL n'accepte pas de valeur
-- par defaut sur une colonne TEXT, et ce libelle vient de Stripe, il est court.
-- Seule la valeur par defaut change, "Soutien libre" n'ayant plus cours.
ALTER TABLE `Payment` MODIFY `description` VARCHAR(191) NOT NULL DEFAULT 'Prestation Usako';
