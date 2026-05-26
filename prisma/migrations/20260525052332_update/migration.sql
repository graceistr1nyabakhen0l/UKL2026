/*
  Warnings:

  - You are about to drop the column `medicineFee` on the `transaction` table. All the data in the column will be lost.
  - You are about to drop the column `medicineName` on the `transaction` table. All the data in the column will be lost.
  - You are about to drop the column `medicinePrice` on the `transaction` table. All the data in the column will be lost.
  - You are about to drop the column `medicineQty` on the `transaction` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `appointment` MODIFY `complaint` TEXT NOT NULL;

-- AlterTable
ALTER TABLE `doctor` MODIFY `price` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `message` MODIFY `content` TEXT NOT NULL;

-- AlterTable
ALTER TABLE `transaction` DROP COLUMN `medicineFee`,
    DROP COLUMN `medicineName`,
    DROP COLUMN `medicinePrice`,
    DROP COLUMN `medicineQty`,
    MODIFY `doctorFee` INTEGER NOT NULL,
    MODIFY `totalAmount` INTEGER NOT NULL;

-- CreateTable
CREATE TABLE `TransactionItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `transactionId` INTEGER NOT NULL,
    `obatId` INTEGER NOT NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `priceAtBuy` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `TransactionItem` ADD CONSTRAINT `TransactionItem_transactionId_fkey` FOREIGN KEY (`transactionId`) REFERENCES `Transaction`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TransactionItem` ADD CONSTRAINT `TransactionItem_obatId_fkey` FOREIGN KEY (`obatId`) REFERENCES `Obat`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
