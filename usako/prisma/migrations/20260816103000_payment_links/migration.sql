-- CreateTable
CREATE TABLE `PaymentLink` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `token` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NOT NULL,
    `clientName` VARCHAR(191) NULL,
    `amount` INTEGER NULL,
    `usedAt` DATETIME(3) NULL,
    `usedByIntent` VARCHAR(191) NULL,
    `expiresAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `PaymentLink_token_key`(`token`),
    UNIQUE INDEX `PaymentLink_usedByIntent_key`(`usedByIntent`),
    INDEX `PaymentLink_usedAt_idx`(`usedAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
