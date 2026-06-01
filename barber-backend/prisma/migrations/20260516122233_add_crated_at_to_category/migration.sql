/*
  Warnings:

  - You are about to drop the `_VolunteerOfferCategories` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_VolunteerOfferCategories" DROP CONSTRAINT "_VolunteerOfferCategories_A_fkey";

-- DropForeignKey
ALTER TABLE "_VolunteerOfferCategories" DROP CONSTRAINT "_VolunteerOfferCategories_B_fkey";

-- AlterTable
ALTER TABLE "categories" ADD COLUMN     "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- DropTable
DROP TABLE "_VolunteerOfferCategories";

-- CreateTable
CREATE TABLE "_UserVolunteerOffers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_UserVolunteerOffers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CategoryToVolunteerOffer" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CategoryToVolunteerOffer_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_UserVolunteerOffers_B_index" ON "_UserVolunteerOffers"("B");

-- CreateIndex
CREATE INDEX "_CategoryToVolunteerOffer_B_index" ON "_CategoryToVolunteerOffer"("B");

-- AddForeignKey
ALTER TABLE "_UserVolunteerOffers" ADD CONSTRAINT "_UserVolunteerOffers_A_fkey" FOREIGN KEY ("A") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserVolunteerOffers" ADD CONSTRAINT "_UserVolunteerOffers_B_fkey" FOREIGN KEY ("B") REFERENCES "volunteer_offers"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" ADD CONSTRAINT "_CategoryToVolunteerOffer_A_fkey" FOREIGN KEY ("A") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" ADD CONSTRAINT "_CategoryToVolunteerOffer_B_fkey" FOREIGN KEY ("B") REFERENCES "volunteer_offers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
