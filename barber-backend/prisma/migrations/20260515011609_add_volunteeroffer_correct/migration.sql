-- CreateTable
CREATE TABLE "_UserVolunteerOffers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_UserVolunteerOffers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_UserVolunteerOffers_B_index" ON "_UserVolunteerOffers"("B");

-- AddForeignKey
ALTER TABLE "_UserVolunteerOffers" ADD CONSTRAINT "_UserVolunteerOffers_A_fkey" FOREIGN KEY ("A") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserVolunteerOffers" ADD CONSTRAINT "_UserVolunteerOffers_B_fkey" FOREIGN KEY ("B") REFERENCES "volunteer_offers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
