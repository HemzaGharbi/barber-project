/*
  Warnings:

  - You are about to drop the `_CategoryToVolunteerOffer` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" DROP CONSTRAINT "_CategoryToVolunteerOffer_A_fkey";

-- DropForeignKey
ALTER TABLE "_CategoryToVolunteerOffer" DROP CONSTRAINT "_CategoryToVolunteerOffer_B_fkey";

-- DropTable
DROP TABLE "_CategoryToVolunteerOffer";

-- CreateTable
CREATE TABLE "_VolunteerOfferCategories" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_VolunteerOfferCategories_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_VolunteerOfferCategories_B_index" ON "_VolunteerOfferCategories"("B");

-- AddForeignKey
ALTER TABLE "_VolunteerOfferCategories" ADD CONSTRAINT "_VolunteerOfferCategories_A_fkey" FOREIGN KEY ("A") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_VolunteerOfferCategories" ADD CONSTRAINT "_VolunteerOfferCategories_B_fkey" FOREIGN KEY ("B") REFERENCES "volunteer_offers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
