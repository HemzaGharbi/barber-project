/*
  Warnings:

  - You are about to drop the `Bonus` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Bonus" DROP CONSTRAINT "Bonus_clientId_fkey";

-- DropTable
DROP TABLE "Bonus";

-- CreateTable
CREATE TABLE "BonusItem" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "pointsRequired" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BonusItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BonusRedemption" (
    "id" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "bonusItemId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BonusRedemption_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BonusRedemption" ADD CONSTRAINT "BonusRedemption_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BonusRedemption" ADD CONSTRAINT "BonusRedemption_bonusItemId_fkey" FOREIGN KEY ("bonusItemId") REFERENCES "BonusItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
