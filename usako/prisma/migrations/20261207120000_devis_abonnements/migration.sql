-- Devis, abonnements mensuels et historique de la fiche client.
--
-- Migration purement additive, sans perte de donnees :
--   * Client : 4 colonnes nouvelles, toutes facultatives ou avec une valeur
--     par defaut (offer NULL, domain NULL, gaAccess false, gscAccess false).
--   * Payment : method (defaut STRIPE, donc tous les paiements existants
--     restent des paiements Stripe) et subscriptionId (NULL), plus un index
--     sur createdAt pour le calcul "encaisse ce mois".
--   * 3 tables nouvelles et vides : Quote, Subscription, ClientEvent.
-- Aucune colonne existante n'est modifiee, renommee ou supprimee, aucune
-- table existante n'est supprimee, aucune ligne n'est reecrite.
--
-- Ecrite comme difference entre le schema de main et le nouveau schema
-- (prisma migrate diff), car l'historique des migrations ne contient pas la
-- creation de Work ni de Payment.description (ajoutes avant les migrations).

-- AlterTable
ALTER TABLE `Client` ADD COLUMN `domain` VARCHAR(191) NULL,
    ADD COLUMN `gaAccess` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `gscAccess` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `offer` ENUM('ESSENTIEL', 'SERENITE') NULL;

-- AlterTable
ALTER TABLE `Payment` ADD COLUMN `method` ENUM('STRIPE', 'VIREMENT') NOT NULL DEFAULT 'STRIPE',
    ADD COLUMN `subscriptionId` INTEGER NULL;

-- CreateTable
CREATE TABLE `Quote` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `number` VARCHAR(191) NOT NULL,
    `status` ENUM('DRAFT', 'SENT', 'ACCEPTED', 'REFUSED') NOT NULL DEFAULT 'DRAFT',
    `amount` INTEGER NOT NULL,
    `description` TEXT NULL,
    `lines` JSON NOT NULL,
    `issuedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `validUntil` DATETIME(3) NULL,
    `clientId` INTEGER NOT NULL,
    `invoiceId` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Quote_number_key`(`number`),
    UNIQUE INDEX `Quote_invoiceId_key`(`invoiceId`),
    INDEX `Quote_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Subscription` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clientId` INTEGER NOT NULL,
    `offer` ENUM('ESSENTIEL', 'SERENITE') NOT NULL,
    `monthlyAmount` INTEGER NOT NULL,
    `status` ENUM('ACTIVE', 'PAUSED', 'CANCELLED') NOT NULL DEFAULT 'ACTIVE',
    `startDate` DATETIME(3) NOT NULL,
    `nextDueDate` DATETIME(3) NOT NULL,
    `lastPaidAt` DATETIME(3) NULL,
    `stripeSubscriptionId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Subscription_stripeSubscriptionId_key`(`stripeSubscriptionId`),
    INDEX `Subscription_status_nextDueDate_idx`(`status`, `nextDueDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ClientEvent` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `clientId` INTEGER NOT NULL,
    `type` VARCHAR(191) NOT NULL,
    `message` TEXT NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `ClientEvent_clientId_createdAt_idx`(`clientId`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Payment_createdAt_idx` ON `Payment`(`createdAt`);

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_subscriptionId_fkey` FOREIGN KEY (`subscriptionId`) REFERENCES `Subscription`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Quote` ADD CONSTRAINT `Quote_clientId_fkey` FOREIGN KEY (`clientId`) REFERENCES `Client`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Quote` ADD CONSTRAINT `Quote_invoiceId_fkey` FOREIGN KEY (`invoiceId`) REFERENCES `Invoice`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Subscription` ADD CONSTRAINT `Subscription_clientId_fkey` FOREIGN KEY (`clientId`) REFERENCES `Client`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ClientEvent` ADD CONSTRAINT `ClientEvent_clientId_fkey` FOREIGN KEY (`clientId`) REFERENCES `Client`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

