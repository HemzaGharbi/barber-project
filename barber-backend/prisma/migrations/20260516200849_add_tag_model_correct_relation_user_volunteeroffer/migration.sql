/*
  Warnings:

  - You are about to drop the column `createAt` on the `categories` table. All the data in the column will be lost.
  - You are about to drop the `_UserVolunteerOffers` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_UserVolunteerOffers" DROP CONSTRAINT "_UserVolunteerOffers_A_fkey";

-- DropForeignKey
ALTER TABLE "_UserVolunteerOffers" DROP CONSTRAINT "_UserVolunteerOffers_B_fkey";

-- AlterTable
ALTER TABLE "categories" DROP COLUMN "createAt",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ALTER COLUMN "icon" DROP NOT NULL;

-- DropTable
DROP TABLE "_UserVolunteerOffers";

-- CreateTable
CREATE TABLE "tags" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tags_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_TagToVolunteerOffer" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TagToVolunteerOffer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "tags_name_key" ON "tags"("name");

-- CreateIndex
CREATE INDEX "_TagToVolunteerOffer_B_index" ON "_TagToVolunteerOffer"("B");

-- AddForeignKey
ALTER TABLE "_TagToVolunteerOffer" ADD CONSTRAINT "_TagToVolunteerOffer_A_fkey" FOREIGN KEY ("A") REFERENCES "tags"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TagToVolunteerOffer" ADD CONSTRAINT "_TagToVolunteerOffer_B_fkey" FOREIGN KEY ("B") REFERENCES "volunteer_offers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
